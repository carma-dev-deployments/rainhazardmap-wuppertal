const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/shadow-sun-vector-BAI9mDaI.js","assets/index-Cb_wjuN1.js","assets/rolldown-runtime-CRPlNszT.js","assets/index-BJ2q3gul.css","assets/ShadowProjectionDebugView-LwZrPWuT.js","assets/segmented-CIVczq7e.js","assets/theme-D2ZBi_bc.js","assets/ShadowSimulationDisplaySettingsPanel-CdPn-DLy.js","assets/ShadowSimulationCurveSettings-U2encrYg.js"])))=>i.map(i=>d[i]);
import{o as e,r as t,t as n}from"./rolldown-runtime-CRPlNszT.js";import{$ as r,$o as i,$r as a,Ai as o,Ao as s,B as c,Ba as l,Bo as u,Br as d,Ci as f,Cn as p,Co as m,Cs as h,D as g,Di as _,Do as v,Ds as y,E as b,Ea as x,Ei as S,Eo as C,Es as w,Fa as T,G as E,Gi as D,H as O,Hi as k,Ho as A,I as j,Ia as M,Ir as N,J as P,Jo as F,K as I,Ki as L,L as ee,La as R,Li as te,Lo as ne,M as re,Mi as ie,Mo as ae,Mt as oe,N as se,Ni as z,No as ce,Ns as B,O as V,Oi as le,Oo as ue,P as de,Pi as H,Pr as fe,Q as pe,Qa as me,Qo as he,Qr as U,R as ge,Ra as _e,Ri as ve,Ro as ye,Rr as be,Sa as xe,Si as Se,So as Ce,Ss as we,T as Te,Ta as Ee,Ti as et,To as tt,Ts as nt,U as rt,Ui as it,Uo as W,V as at,Vo as ot,Vr as st,Vs as ct,W as lt,Wi as ut,Wo as dt,X as ft,Xa as pt,Xo as mt,Y as ht,Yo as gt,Z as _t,Zo as vt,Zr as yt,Zt as bt,_i as xt,_n as St,_s as G,_t as Ct,aa as wt,ai as Tt,an as Et,as as en,ba as tn,bi as nn,bo as rn,cn as an,co as on,ct as sn,da as cn,di as ln,dn as un,do as dn,ds as fn,ei as pn,es as mn,et as hn,fa as gn,fi as _n,fn as vn,fo as yn,fs as K,ft as bn,ga as xn,gi as Sn,go as Cn,gs as wn,gt as Tn,ha as En,hi as er,hn as tr,ho as nr,hs as rr,ii as ir,in as ar,is as or,it as sr,j as cr,ja as lr,ji as ur,jo as dr,js as fr,jt as pr,k as mr,ki as hr,ko as gr,la as _r,li as vr,ln as yr,lr as br,lt as xr,ma as Sr,mi as Cr,mn as wr,mo as Tr,ms as Er,mt as ei,na as ti,ni,nn as ri,ns as ii,nt as ai,o as oi,oa as si,on as ci,oo as li,ot as ui,pa as di,pi as fi,po as pi,pr as mi,ps as hi,pt as gi,q as _i,qo as vi,ra as yi,ri as bi,rn as xi,ro as Si,s as Ci,sa as q,sn as wi,ss as Ti,ta as Ei,ti as ea,tn as ta,to as na,tt as ra,ua as J,ui as ia,un as aa,uo as oa,ut as sa,va as Y,vi as ca,vo as la,vs as ua,vt as da,wa as fa,wi as pa,wo as ma,ws as ha,xa as ga,xi as _a,xo as va,xs as ya,ya as X,yi as ba,ys as xa,z as Sa,zi as Ca,zo as wa,zr as Ta}from"./index-Cb_wjuN1.js";var Ea=n(((e,t,n)=>{var r;(function(n,i){typeof e==`object`&&t!==void 0?t.exports=i():typeof r==`function`&&r.amd?r(i):(n=typeof globalThis<`u`?globalThis:n||self).dayjs=i()})(n,(function(){var e=1e3,t=6e4,n=36e5,r=`millisecond`,i=`second`,a=`minute`,o=`hour`,s=`week`,c=`month`,l=`quarter`,u=`year`,d=`date`,f=`Invalid Date`,p=/^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/,m=/\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g,h={name:`en`,weekdays:`Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday`.split(`_`),months:`January_February_March_April_May_June_July_August_September_October_November_December`.split(`_`),ordinal:function(e){var t=[`th`,`st`,`nd`,`rd`],n=e%100;return`[`+e+(t[(n-20)%10]||t[n]||t[0])+`]`}},g=function(e,t,n){var r=String(e);return!r||r.length>=t?e:``+Array(t+1-r.length).join(n)+e},_={s:g,z:function(e){var t=-e.utcOffset(),n=Math.abs(t),r=Math.floor(n/60),i=n%60;return(t<=0?`+`:`-`)+g(r,2,`0`)+`:`+g(i,2,`0`)},m:function e(t,n){if(t.date()<n.date())return-e(n,t);var r=12*(n.year()-t.year())+(n.month()-t.month()),i=t.clone().add(r,c),a=n-i<0,o=t.clone().add(r+(a?-1:1),c);return+(-(r+(n-i)/(a?i-o:o-i))||0)},a:function(e){return e<0?Math.ceil(e)||0:Math.floor(e)},p:function(e){return{M:c,y:u,w:s,d:`day`,D:d,h:o,m:a,s:i,ms:r,Q:l}[e]||String(e||``).toLowerCase().replace(/s$/,``)},u:function(e){return e===void 0}},v=`en`,y={};y[v]=h;var b=`$isDayjsObject`,x=function(e){return e instanceof T||!(!e||!e[b])},S=function e(t,n,r){var i;if(!t)return v;if(typeof t==`string`){var a=t.toLowerCase();y[a]&&(i=a),n&&(y[a]=n,i=a);var o=t.split(`-`);if(!i&&o.length>1)return e(o[0])}else{var s=t.name;y[s]=t,i=s}return!r&&i&&(v=i),i||!r&&v},C=function(e,t){if(x(e))return e.clone();var n=typeof t==`object`?t:{};return n.date=e,n.args=arguments,new T(n)},w=_;w.l=S,w.i=x,w.w=function(e,t){return C(e,{locale:t.$L,utc:t.$u,x:t.$x,$offset:t.$offset})};var T=function(){function h(e){this.$L=S(e.locale,null,!0),this.parse(e),this.$x=this.$x||e.x||{},this[b]=!0}var g=h.prototype;return g.parse=function(e){this.$d=function(e){var t=e.date,n=e.utc;if(t===null)return new Date(NaN);if(w.u(t))return new Date;if(t instanceof Date)return new Date(t);if(typeof t==`string`&&!/Z$/i.test(t)){var r=t.match(p);if(r){var i=r[2]-1||0,a=(r[7]||`0`).substring(0,3);return n?new Date(Date.UTC(r[1],i,r[3]||1,r[4]||0,r[5]||0,r[6]||0,a)):new Date(r[1],i,r[3]||1,r[4]||0,r[5]||0,r[6]||0,a)}}return new Date(t)}(e),this.init()},g.init=function(){var e=this.$d;this.$y=e.getFullYear(),this.$M=e.getMonth(),this.$D=e.getDate(),this.$W=e.getDay(),this.$H=e.getHours(),this.$m=e.getMinutes(),this.$s=e.getSeconds(),this.$ms=e.getMilliseconds()},g.$utils=function(){return w},g.isValid=function(){return this.$d.toString()!==f},g.isSame=function(e,t){var n=C(e);return this.startOf(t)<=n&&n<=this.endOf(t)},g.isAfter=function(e,t){return C(e)<this.startOf(t)},g.isBefore=function(e,t){return this.endOf(t)<C(e)},g.$g=function(e,t,n){return w.u(e)?this[t]:this.set(n,e)},g.unix=function(){return Math.floor(this.valueOf()/1e3)},g.valueOf=function(){return this.$d.getTime()},g.startOf=function(e,t){var n=this,r=!!w.u(t)||t,l=w.p(e),f=function(e,t){var i=w.w(n.$u?Date.UTC(n.$y,t,e):new Date(n.$y,t,e),n);return r?i:i.endOf(`day`)},p=function(e,t){return w.w(n.toDate()[e].apply(n.toDate(`s`),(r?[0,0,0,0]:[23,59,59,999]).slice(t)),n)},m=this.$W,h=this.$M,g=this.$D,_=`set`+(this.$u?`UTC`:``);switch(l){case u:return r?f(1,0):f(31,11);case c:return r?f(1,h):f(0,h+1);case s:var v=this.$locale().weekStart||0,y=(m<v?m+7:m)-v;return f(r?g-y:g+(6-y),h);case`day`:case d:return p(_+`Hours`,0);case o:return p(_+`Minutes`,1);case a:return p(_+`Seconds`,2);case i:return p(_+`Milliseconds`,3);default:return this.clone()}},g.endOf=function(e){return this.startOf(e,!1)},g.$set=function(e,t){var n,s=w.p(e),l=`set`+(this.$u?`UTC`:``),f=(n={},n.day=l+`Date`,n[d]=l+`Date`,n[c]=l+`Month`,n[u]=l+`FullYear`,n[o]=l+`Hours`,n[a]=l+`Minutes`,n[i]=l+`Seconds`,n[r]=l+`Milliseconds`,n)[s],p=s===`day`?this.$D+(t-this.$W):t;if(s===c||s===u){var m=this.clone().set(d,1);m.$d[f](p),m.init(),this.$d=m.set(d,Math.min(this.$D,m.daysInMonth())).$d}else f&&this.$d[f](p);return this.init(),this},g.set=function(e,t){return this.clone().$set(e,t)},g.get=function(e){return this[w.p(e)]()},g.add=function(r,l){var d,f=this;r=Number(r);var p=w.p(l),m=function(e){var t=C(f);return w.w(t.date(t.date()+Math.round(e*r)),f)};if(p===c)return this.set(c,this.$M+r);if(p===u)return this.set(u,this.$y+r);if(p===`day`)return m(1);if(p===s)return m(7);var h=(d={},d[a]=t,d[o]=n,d[i]=e,d)[p]||1,g=this.$d.getTime()+r*h;return w.w(g,this)},g.subtract=function(e,t){return this.add(-1*e,t)},g.format=function(e){var t=this,n=this.$locale();if(!this.isValid())return n.invalidDate||f;var r=e||`YYYY-MM-DDTHH:mm:ssZ`,i=w.z(this),a=this.$H,o=this.$m,s=this.$M,c=n.weekdays,l=n.months,u=n.meridiem,d=function(e,n,i,a){return e&&(e[n]||e(t,r))||i[n].slice(0,a)},p=function(e){return w.s(a%12||12,e,`0`)},h=u||function(e,t,n){var r=e<12?`AM`:`PM`;return n?r.toLowerCase():r};return r.replace(m,(function(e,r){return r||function(e){switch(e){case`YY`:return String(t.$y).slice(-2);case`YYYY`:return w.s(t.$y,4,`0`);case`M`:return s+1;case`MM`:return w.s(s+1,2,`0`);case`MMM`:return d(n.monthsShort,s,l,3);case`MMMM`:return d(l,s);case`D`:return t.$D;case`DD`:return w.s(t.$D,2,`0`);case`d`:return String(t.$W);case`dd`:return d(n.weekdaysMin,t.$W,c,2);case`ddd`:return d(n.weekdaysShort,t.$W,c,3);case`dddd`:return c[t.$W];case`H`:return String(a);case`HH`:return w.s(a,2,`0`);case`h`:return p(1);case`hh`:return p(2);case`a`:return h(a,o,!0);case`A`:return h(a,o,!1);case`m`:return String(o);case`mm`:return w.s(o,2,`0`);case`s`:return String(t.$s);case`ss`:return w.s(t.$s,2,`0`);case`SSS`:return w.s(t.$ms,3,`0`);case`Z`:return i}return null}(e)||i.replace(`:`,``)}))},g.utcOffset=function(){return 15*-Math.round(this.$d.getTimezoneOffset()/15)},g.diff=function(r,d,f){var p,m=this,h=w.p(d),g=C(r),_=(g.utcOffset()-this.utcOffset())*t,v=this-g,y=function(){return w.m(m,g)};switch(h){case u:p=y()/12;break;case c:p=y();break;case l:p=y()/3;break;case s:p=(v-_)/6048e5;break;case`day`:p=(v-_)/864e5;break;case o:p=v/n;break;case a:p=v/t;break;case i:p=v/e;break;default:p=v}return f?p:w.a(p)},g.daysInMonth=function(){return this.endOf(c).$D},g.$locale=function(){return y[this.$L]},g.locale=function(e,t){if(!e)return this.$L;var n=this.clone(),r=S(e,t,!0);return r&&(n.$L=r),n},g.clone=function(){return w.w(this.$d,this)},g.toDate=function(){return new Date(this.valueOf())},g.toJSON=function(){return this.isValid()?this.toISOString():null},g.toISOString=function(){return this.$d.toISOString()},g.toString=function(){return this.$d.toUTCString()},h}(),E=T.prototype;return C.prototype=E,[[`$ms`,r],[`$s`,i],[`$m`,a],[`$H`,o],[`$W`,`day`],[`$M`,c],[`$y`,u],[`$D`,d]].forEach((function(e){E[e[1]]=function(t){return this.$g(t,e[0],e[1])}})),C.extend=function(e,t){return e.$i||=(e(t,T,C),!0),C},C.locale=S,C.isDayjs=x,C.unix=function(e){return C(1e3*e)},C.en=y[v],C.Ls=y,C.p={},C}))})),eo=n(((e,t,n)=>{var r;(function(n,i){typeof e==`object`&&t!==void 0?t.exports=i():typeof r==`function`&&r.amd?r(i):(n=typeof globalThis<`u`?globalThis:n||self).dayjs_plugin_weekday=i()})(n,(function(){return function(e,t){t.prototype.weekday=function(e){var t=this.$locale().weekStart||0,n=this.$W,r=(n<t?n+7:n)-t;return this.$utils().u(e)?r:this.subtract(r,`day`).add(e,`day`)}}}))})),to=n(((e,t,n)=>{var r;(function(n,i){typeof e==`object`&&t!==void 0?t.exports=i():typeof r==`function`&&r.amd?r(i):(n=typeof globalThis<`u`?globalThis:n||self).dayjs_plugin_localeData=i()})(n,(function(){return function(e,t,n){var r=t.prototype,i=function(e){return e&&(e.indexOf?e:e.s)},a=function(e,t,n,r,a){var o=e.name?e:e.$locale(),s=i(o[t]),c=i(o[n]),l=s||c.map((function(e){return e.slice(0,r)}));if(!a)return l;var u=o.weekStart;return l.map((function(e,t){return l[(t+(u||0))%7]}))},o=function(){return n.Ls[n.locale()]},s=function(e,t){return e.formats[t]||e.formats[t.toUpperCase()].replace(/(\[[^\]]+])|(MMMM|MM|DD|dddd)/g,(function(e,t,n){return t||n.slice(1)}))},c=function(){var e=this;return{months:function(t){return t?t.format(`MMMM`):a(e,`months`)},monthsShort:function(t){return t?t.format(`MMM`):a(e,`monthsShort`,`months`,3)},firstDayOfWeek:function(){return e.$locale().weekStart||0},weekdays:function(t){return t?t.format(`dddd`):a(e,`weekdays`)},weekdaysMin:function(t){return t?t.format(`dd`):a(e,`weekdaysMin`,`weekdays`,2)},weekdaysShort:function(t){return t?t.format(`ddd`):a(e,`weekdaysShort`,`weekdays`,3)},longDateFormat:function(t){return s(e.$locale(),t)},meridiem:this.$locale().meridiem,ordinal:this.$locale().ordinal}};r.localeData=function(){return c.bind(this)()},n.localeData=function(){var e=o();return{firstDayOfWeek:function(){return e.weekStart||0},weekdays:function(){return n.weekdays()},weekdaysShort:function(){return n.weekdaysShort()},weekdaysMin:function(){return n.weekdaysMin()},months:function(){return n.months()},monthsShort:function(){return n.monthsShort()},longDateFormat:function(t){return s(e,t)},meridiem:e.meridiem,ordinal:e.ordinal}},n.months=function(){return a(o(),`months`)},n.monthsShort=function(){return a(o(),`monthsShort`,`months`,3)},n.weekdays=function(e){return a(o(),`weekdays`,null,null,e)},n.weekdaysShort=function(e){return a(o(),`weekdaysShort`,`weekdays`,3,e)},n.weekdaysMin=function(e){return a(o(),`weekdaysMin`,`weekdays`,2,e)}}}))})),no=n(((e,t,n)=>{var r;(function(n,i){typeof e==`object`&&t!==void 0?t.exports=i():typeof r==`function`&&r.amd?r(i):(n=typeof globalThis<`u`?globalThis:n||self).dayjs_plugin_weekOfYear=i()})(n,(function(){var e=`week`,t=`year`;return function(n,r,i){var a=r.prototype;a.week=function(n){if(n===void 0&&(n=null),n!==null)return this.add(7*(n-this.week()),`day`);var r=this.$locale().yearStart||1;if(this.month()===11&&this.date()>25){var a=i(this).startOf(t).add(1,t).date(r),o=i(this).endOf(e);if(a.isBefore(o))return 1}var s=i(this).startOf(t).date(r).startOf(e).subtract(1,`millisecond`),c=this.diff(s,e,!0);return c<0?i(this).startOf(`week`).week():Math.ceil(c)},a.weeks=function(e){return e===void 0&&(e=null),this.week(e)}}}))})),ro=n(((e,t,n)=>{var r;(function(n,i){typeof e==`object`&&t!==void 0?t.exports=i():typeof r==`function`&&r.amd?r(i):(n=typeof globalThis<`u`?globalThis:n||self).dayjs_plugin_weekYear=i()})(n,(function(){return function(e,t){t.prototype.weekYear=function(){var e=this.month(),t=this.week(),n=this.year();return t===1&&e===11?n+1:e===0&&t>=52?n-1:n}}}))})),io=n(((e,t,n)=>{var r;(function(n,i){typeof e==`object`&&t!==void 0?t.exports=i():typeof r==`function`&&r.amd?r(i):(n=typeof globalThis<`u`?globalThis:n||self).dayjs_plugin_advancedFormat=i()})(n,(function(){return function(e,t){var n=t.prototype,r=n.format;n.format=function(e){var t=this,n=this.$locale();if(!this.isValid())return r.bind(this)(e);var i=this.$utils(),a=(e||`YYYY-MM-DDTHH:mm:ssZ`).replace(/\[([^\]]+)]|Q|wo|ww|w|WW|W|zzz|z|gggg|GGGG|Do|X|x|k{1,2}|S/g,(function(e){switch(e){case`Q`:return Math.ceil((t.$M+1)/3);case`Do`:return n.ordinal(t.$D);case`gggg`:return t.weekYear();case`GGGG`:return t.isoWeekYear();case`wo`:return n.ordinal(t.week(),`W`);case`w`:case`ww`:return i.s(t.week(),e===`w`?1:2,`0`);case`W`:case`WW`:return i.s(t.isoWeek(),e===`W`?1:2,`0`);case`k`:case`kk`:return i.s(String(t.$H===0?24:t.$H),e===`k`?1:2,`0`);case`X`:return Math.floor(t.$d.getTime()/1e3);case`x`:return t.$d.getTime();case`z`:return`[`+t.offsetName()+`]`;case`zzz`:return`[`+t.offsetName(`long`)+`]`;default:return e}}));return r.bind(this)(a)}}}))})),ao=n(((e,t,n)=>{var r;(function(n,i){typeof e==`object`&&t!==void 0?t.exports=i():typeof r==`function`&&r.amd?r(i):(n=typeof globalThis<`u`?globalThis:n||self).dayjs_plugin_customParseFormat=i()})(n,(function(){var e={LTS:`h:mm:ss A`,LT:`h:mm A`,L:`MM/DD/YYYY`,LL:`MMMM D, YYYY`,LLL:`MMMM D, YYYY h:mm A`,LLLL:`dddd, MMMM D, YYYY h:mm A`},t=/(\[[^[]*\])|([-_:/.,()\s]+)|(A|a|YYYY|YY?|MM?M?M?|Do|DD?|hh?|HH?|mm?|ss?|S{1,3}|z|ZZ?)/g,n=/\d\d/,r=/\d\d?/,i=/\d*[^-_:/,()\s\d]+/,a={},o=function(e){return(e=+e)+(e>68?1900:2e3)},s=function(e){return function(t){this[e]=+t}},c=[/[+-]\d\d:?(\d\d)?|Z/,function(e){(this.zone||={}).offset=function(e){if(!e||e===`Z`)return 0;var t=e.match(/([+-]|\d\d)/g),n=60*t[1]+(+t[2]||0);return n===0?0:t[0]===`+`?-n:n}(e)}],l=function(e){var t=a[e];return t&&(t.indexOf?t:t.s.concat(t.f))},u=function(e,t){var n,r=a.meridiem;if(r){for(var i=1;i<=24;i+=1)if(e.indexOf(r(i,0,t))>-1){n=i>12;break}}else n=e===(t?`pm`:`PM`);return n},d={A:[i,function(e){this.afternoon=u(e,!1)}],a:[i,function(e){this.afternoon=u(e,!0)}],S:[/\d/,function(e){this.milliseconds=100*e}],SS:[n,function(e){this.milliseconds=10*e}],SSS:[/\d{3}/,function(e){this.milliseconds=+e}],s:[r,s(`seconds`)],ss:[r,s(`seconds`)],m:[r,s(`minutes`)],mm:[r,s(`minutes`)],H:[r,s(`hours`)],h:[r,s(`hours`)],HH:[r,s(`hours`)],hh:[r,s(`hours`)],D:[r,s(`day`)],DD:[n,s(`day`)],Do:[i,function(e){var t=a.ordinal,n=e.match(/\d+/);if(this.day=n[0],t)for(var r=1;r<=31;r+=1)t(r).replace(/\[|\]/g,``)===e&&(this.day=r)}],M:[r,s(`month`)],MM:[n,s(`month`)],MMM:[i,function(e){var t=l(`months`),n=(l(`monthsShort`)||t.map((function(e){return e.slice(0,3)}))).indexOf(e)+1;if(n<1)throw Error();this.month=n%12||n}],MMMM:[i,function(e){var t=l(`months`).indexOf(e)+1;if(t<1)throw Error();this.month=t%12||t}],Y:[/[+-]?\d+/,s(`year`)],YY:[n,function(e){this.year=o(e)}],YYYY:[/\d{4}/,s(`year`)],Z:c,ZZ:c};function f(n){for(var r=n,i=a&&a.formats,o=(n=r.replace(/(\[[^\]]+])|(LTS?|l{1,4}|L{1,4})/g,(function(t,n,r){var a=r&&r.toUpperCase();return n||i[r]||e[r]||i[a].replace(/(\[[^\]]+])|(MMMM|MM|DD|dddd)/g,(function(e,t,n){return t||n.slice(1)}))}))).match(t),s=o.length,c=0;c<s;c+=1){var l=o[c],u=d[l],f=u&&u[0],p=u&&u[1];o[c]=p?{regex:f,parser:p}:l.replace(/^\[|\]$/g,``)}return function(e){for(var t={},n=0,r=0;n<s;n+=1){var i=o[n];if(typeof i==`string`)r+=i.length;else{var a=i.regex,c=i.parser,l=e.slice(r),u=a.exec(l)[0];c.call(t,u),e=e.replace(u,``)}}return function(e){var t=e.afternoon;if(t!==void 0){var n=e.hours;t?n<12&&(e.hours+=12):n===12&&(e.hours=0),delete e.afternoon}}(t),t}}return function(e,t,n){n.p.customParseFormat=!0,e&&e.parseTwoDigitYear&&(o=e.parseTwoDigitYear);var r=t.prototype,i=r.parse;r.parse=function(e){var t=e.date,r=e.utc,o=e.args;this.$u=r;var s=o[1];if(typeof s==`string`){var c=!0===o[2],l=!0===o[3],u=c||l,d=o[2];l&&(d=o[2]),a=this.$locale(),!c&&d&&(a=n.Ls[d]),this.$d=function(e,t,n){try{if([`x`,`X`].indexOf(t)>-1)return new Date((t===`X`?1e3:1)*e);var r=f(t)(e),i=r.year,a=r.month,o=r.day,s=r.hours,c=r.minutes,l=r.seconds,u=r.milliseconds,d=r.zone,p=new Date,m=o||(i||a?1:p.getDate()),h=i||p.getFullYear(),g=0;i&&!a||(g=a>0?a-1:p.getMonth());var _=s||0,v=c||0,y=l||0,b=u||0;return d?new Date(Date.UTC(h,g,m,_,v,y,b+60*d.offset*1e3)):n?new Date(Date.UTC(h,g,m,_,v,y,b)):new Date(h,g,m,_,v,y,b)}catch{return new Date(``)}}(t,s,r),this.init(),d&&!0!==d&&(this.$L=this.locale(d).$L),u&&t!=this.format(s)&&(this.$d=new Date(``)),a={}}else if(s instanceof Array)for(var p=s.length,m=1;m<=p;m+=1){o[1]=s[m-1];var h=n.apply(this,o);if(h.isValid()){this.$d=h.$d,this.$L=h.$L,this.init();break}m===p&&(this.$d=new Date(``))}else i.call(this,e)}}}))})),oo=e(Ea()),so=e(eo()),co=e(to()),lo=e(no()),uo=e(ro()),fo=e(io()),po=e(ao());oo.default.extend(po.default),oo.default.extend(fo.default),oo.default.extend(so.default),oo.default.extend(co.default),oo.default.extend(lo.default),oo.default.extend(uo.default),oo.default.extend(function(e,t){var n=t.prototype,r=n.format;n.format=function(e){var t=(e||``).replace(`Wo`,`wo`);return r.bind(this)(t)}});var mo={bn_BD:`bn-bd`,by_BY:`be`,en_GB:`en-gb`,en_US:`en`,fr_BE:`fr`,fr_CA:`fr-ca`,hy_AM:`hy-am`,kmr_IQ:`ku`,nl_BE:`nl-be`,pt_BR:`pt-br`,zh_CN:`zh-cn`,zh_HK:`zh-hk`,zh_TW:`zh-tw`},ho=function(e){return mo[e]||e.split(`_`)[0]},go=function(){ga(!1,`Not match any format. Please help to fire a issue about this.`)},_o={getNow:function(){return(0,oo.default)()},getFixedDate:function(e){return(0,oo.default)(e,[`YYYY-M-DD`,`YYYY-MM-DD`])},getEndDate:function(e){return e.endOf(`month`)},getWeekDay:function(e){var t=e.locale(`en`);return t.weekday()+t.localeData().firstDayOfWeek()},getYear:function(e){return e.year()},getMonth:function(e){return e.month()},getDate:function(e){return e.date()},getHour:function(e){return e.hour()},getMinute:function(e){return e.minute()},getSecond:function(e){return e.second()},getMillisecond:function(e){return e.millisecond()},addYear:function(e,t){return e.add(t,`year`)},addMonth:function(e,t){return e.add(t,`month`)},addDate:function(e,t){return e.add(t,`day`)},setYear:function(e,t){return e.year(t)},setMonth:function(e,t){return e.month(t)},setDate:function(e,t){return e.date(t)},setHour:function(e,t){return e.hour(t)},setMinute:function(e,t){return e.minute(t)},setSecond:function(e,t){return e.second(t)},setMillisecond:function(e,t){return e.millisecond(t)},isAfter:function(e,t){return e.isAfter(t)},isValidate:function(e){return e.isValid()},locale:{getWeekFirstDay:function(e){return(0,oo.default)().locale(ho(e)).localeData().firstDayOfWeek()},getWeekFirstDate:function(e,t){return t.locale(ho(e)).weekday(0)},getWeek:function(e,t){return t.locale(ho(e)).week()},getShortWeekDays:function(e){return(0,oo.default)().locale(ho(e)).localeData().weekdaysMin()},getShortMonths:function(e){return(0,oo.default)().locale(ho(e)).localeData().monthsShort()},format:function(e,t,n){return t.locale(ho(e)).format(n)},parse:function(e,t,n){for(var r=ho(e),i=0;i<n.length;i+=1){var a=n[i],o=t;if(a.includes(`wo`)||a.includes(`Wo`)){for(var s=o.split(`-`)[0],c=o.split(`-`)[1],l=(0,oo.default)(s,`YYYY`).startOf(`year`).locale(r),u=0;u<=52;u+=1){var d=l.add(u,`week`);if(d.format(`Wo`)===c)return d}return go(),null}var f=(0,oo.default)(o,a,!0).locale(r);if(f.isValid())return f}return t&&go(),null}}},Z=e(ct()),vo=e(fa());function yo(e,t){return e===void 0?t?`bottomRight`:`bottomLeft`:e}function bo(e,t){var n=yo(e,t)?.toLowerCase().endsWith(`right`)?`insetInlineEnd`:`insetInlineStart`;return t&&(n=[`insetInlineStart`,`insetInlineEnd`].find(function(e){return e!==n})),n}var xo=Z.createContext(null),So={bottomLeft:{points:[`tl`,`bl`],offset:[0,4],overflow:{adjustX:1,adjustY:1}},bottomRight:{points:[`tr`,`br`],offset:[0,4],overflow:{adjustX:1,adjustY:1}},topLeft:{points:[`bl`,`tl`],offset:[0,-4],overflow:{adjustX:0,adjustY:1}},topRight:{points:[`br`,`tr`],offset:[0,-4],overflow:{adjustX:0,adjustY:1}}};function Co(e){var t=e.popupElement,n=e.popupStyle,r=e.popupClassName,i=e.popupAlign,a=e.transitionName,o=e.getPopupContainer,s=e.children,c=e.range,l=e.placement,u=e.builtinPlacements,d=u===void 0?So:u,f=e.direction,p=e.visible,m=e.onClose,h=`${Z.useContext(xo).prefixCls}-dropdown`,g=yo(l,f===`rtl`);return Z.createElement(er,{showAction:[],hideAction:[`click`],popupPlacement:g,builtinPlacements:d,prefixCls:h,popupTransitionName:a,popup:t,popupAlign:i,popupVisible:p,popupClassName:(0,vo.default)(r,X(X({},`${h}-range`,c),`${h}-rtl`,f===`rtl`)),popupStyle:n,stretch:`minWidth`,getPopupContainer:o,onPopupVisibleChange:function(e){e||m()}},s)}function wo(e,t){for(var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:`0`,r=String(e);r.length<t;)r=`${n}${r}`;return r}function To(e){return e==null?[]:Array.isArray(e)?e:[e]}function Eo(e,t,n){var r=gn(e);return r[t]=n,r}function es(e,t){var n={};return(t||Object.keys(e)).forEach(function(t){e[t]!==void 0&&(n[t]=e[t])}),n}function ts(e,t,n){if(n)return n;switch(e){case`time`:return t.fieldTimeFormat;case`datetime`:return t.fieldDateTimeFormat;case`month`:return t.fieldMonthFormat;case`year`:return t.fieldYearFormat;case`quarter`:return t.fieldQuarterFormat;case`week`:return t.fieldWeekFormat;default:return t.fieldDateFormat}}function ns(e,t,n){var r=n===void 0?t[t.length-1]:n,i=t.find(function(t){return e[t]});return r===i?void 0:e[i]}function rs(e){return es(e,[`placement`,`builtinPlacements`,`popupAlign`,`getPopupContainer`,`transitionName`,`direction`])}function is(e,t,n,r){var i=Z.useMemo(function(){return e||function(e,r){var i=e;return t&&r.type===`date`?t(i,r.today):n&&r.type===`month`?n(i,r.locale):r.originNode}},[e,n,t]);return Z.useCallback(function(e,t){return i(e,Y(Y({},t),{},{range:r}))},[i,r])}function as(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:[],r=Z.useState([!1,!1]),i=J(r,2),a=i[0],o=i[1];return[Z.useMemo(function(){return a.map(function(r,i){if(r)return!0;var a=e[i];return a?!!(!n[i]&&!a||a&&t(a,{activeIndex:i})):!1})},[e,a,t,n]),function(e,t){o(function(n){return Eo(n,t,e)})}]}function os(e,t,n,r,i){var a=``,o=[];return e&&o.push(i?`hh`:`HH`),t&&o.push(`mm`),n&&o.push(`ss`),a=o.join(`:`),r&&(a+=`.SSS`),i&&(a+=` A`),a}function ss(e,t,n,r,i,a){var o=e.fieldDateTimeFormat,s=e.fieldDateFormat,c=e.fieldTimeFormat,l=e.fieldMonthFormat,u=e.fieldYearFormat,d=e.fieldWeekFormat,f=e.fieldQuarterFormat,p=e.yearFormat,m=e.cellYearFormat,h=e.cellQuarterFormat,g=e.dayFormat,_=e.cellDateFormat,v=os(t,n,r,i,a);return Y(Y({},e),{},{fieldDateTimeFormat:o||`YYYY-MM-DD ${v}`,fieldDateFormat:s||`YYYY-MM-DD`,fieldTimeFormat:c||v,fieldMonthFormat:l||`YYYY-MM`,fieldYearFormat:u||`YYYY`,fieldWeekFormat:d||`gggg-wo`,fieldQuarterFormat:f||`YYYY-[Q]Q`,yearFormat:p||`YYYY`,cellYearFormat:m||`YYYY`,cellQuarterFormat:h||`[Q]Q`,cellDateFormat:_||g||`D`})}function cs(e,t){var n=t.showHour,r=t.showMinute,i=t.showSecond,a=t.showMillisecond,o=t.use12Hours;return Z.useMemo(function(){return ss(e,n,r,i,a,o)},[e,n,r,i,a,o])}function ls(e,t,n){return n??t.some(function(t){return e.includes(t)})}var us=[`showNow`,`showHour`,`showMinute`,`showSecond`,`showMillisecond`,`use12Hours`,`hourStep`,`minuteStep`,`secondStep`,`millisecondStep`,`hideDisabledOptions`,`defaultValue`,`disabledHours`,`disabledMinutes`,`disabledSeconds`,`disabledMilliseconds`,`disabledTime`,`changeOnScroll`,`defaultOpenValue`];function ds(e){var t=es(e,us),n=e.format,r=e.picker,i=null;return n&&(i=n,Array.isArray(i)&&(i=i[0]),i=tn(i)===`object`?i.format:i),r===`time`&&(t.format=i),[t,i]}function fs(e){return e&&typeof e==`string`}function ps(e,t,n,r){return[e,t,n,r].some(function(e){return e!==void 0})}function ms(e,t,n,r,i){var a=t,o=n,s=r;if(!e&&!a&&!o&&!s&&!i)s=o=a=!0;else if(e){var c=[a,o,s].some(function(e){return e===!1}),l=[a,o,s].some(function(e){return e===!0}),u=c?!0:!l;a??=u,o??=u,s??=u}return[a,o,s,i]}function hs(e){var t=e.showTime,n=ds(e),r=J(n,2),i=r[0],a=r[1],o=t&&tn(t)===`object`?t:{},s=Y(Y({defaultOpenValue:o.defaultOpenValue||o.defaultValue},i),o),c=s.showMillisecond,l=s.showHour,u=s.showMinute,d=s.showSecond,f=ms(ps(l,u,d,c),l,u,d,c),p=J(f,3);return l=p[0],u=p[1],d=p[2],[s,Y(Y({},s),{},{showHour:l,showMinute:u,showSecond:d,showMillisecond:c}),s.format,a]}function gs(e,t,n,r,i){if(e===`datetime`||e===`time`){for(var a=r,o=ts(e,i,null),s=[t,n],c=0;c<s.length;c+=1){var l=To(s[c])[0];if(fs(l)){o=l;break}}var u=a.showHour,d=a.showMinute,f=a.showSecond,p=a.showMillisecond,m=a.use12Hours,h=ls(o,[`a`,`A`,`LT`,`LLL`,`LTS`],m),g=ps(u,d,f,p);g||(u=ls(o,[`H`,`h`,`k`,`LT`,`LLL`]),d=ls(o,[`m`,`LT`,`LLL`]),f=ls(o,[`s`,`LTS`]),p=ls(o,[`SSS`]));var _=ms(g,u,d,f,p),v=J(_,3);u=v[0],d=v[1],f=v[2];var y=t||os(u,d,f,p,h);return Y(Y({},a),{},{format:y,showHour:u,showMinute:d,showSecond:f,showMillisecond:p,use12Hours:h})}return null}function _s(e,t,n){return!e&&!t||e===t?!0:!e||!t?!1:n()}function vs(e,t,n){return _s(t,n,function(){return Math.floor(e.getYear(t)/10)===Math.floor(e.getYear(n)/10)})}function ys(e,t,n){return _s(t,n,function(){return e.getYear(t)===e.getYear(n)})}function bs(e,t){return Math.floor(e.getMonth(t)/3)+1}function xs(e,t,n){return _s(t,n,function(){return ys(e,t,n)&&bs(e,t)===bs(e,n)})}function Ss(e,t,n){return _s(t,n,function(){return ys(e,t,n)&&e.getMonth(t)===e.getMonth(n)})}function Cs(e,t,n){return _s(t,n,function(){return ys(e,t,n)&&Ss(e,t,n)&&e.getDate(t)===e.getDate(n)})}function ws(e,t,n){return _s(t,n,function(){return e.getHour(t)===e.getHour(n)&&e.getMinute(t)===e.getMinute(n)&&e.getSecond(t)===e.getSecond(n)})}function Ts(e,t,n){return _s(t,n,function(){return Cs(e,t,n)&&ws(e,t,n)&&e.getMillisecond(t)===e.getMillisecond(n)})}function Es(e,t,n,r){return _s(n,r,function(){return ys(e,e.locale.getWeekFirstDate(t,n),e.locale.getWeekFirstDate(t,r))&&e.locale.getWeek(t,n)===e.locale.getWeek(t,r)})}function ec(e,t,n,r,i){switch(i){case`date`:return Cs(e,n,r);case`week`:return Es(e,t.locale,n,r);case`month`:return Ss(e,n,r);case`quarter`:return xs(e,n,r);case`year`:return ys(e,n,r);case`decade`:return vs(e,n,r);case`time`:return ws(e,n,r);default:return Ts(e,n,r)}}function tc(e,t,n,r){return!t||!n||!r?!1:e.isAfter(r,t)&&e.isAfter(n,r)}function nc(e,t,n,r,i){return ec(e,t,n,r,i)?!0:e.isAfter(n,r)}function rc(e,t){var n=t.generateConfig,r=t.locale,i=t.format;return e?typeof i==`function`?i(e):n.locale.format(r.locale,e,i):``}function ic(e,t,n){var r=t,i=[`getHour`,`getMinute`,`getSecond`,`getMillisecond`];return[`setHour`,`setMinute`,`setSecond`,`setMillisecond`].forEach(function(t,a){r=n?e[t](r,e[i[a]](n)):e[t](r,0)}),r}function ac(e,t,n,r,i){return ut(function(a,o){return!!(n&&n(a,o)||r&&e.isAfter(r,a)&&!ec(e,t,r,a,o.type)||i&&e.isAfter(a,i)&&!ec(e,t,i,a,o.type))})}function oc(e,t,n){return Z.useMemo(function(){var r=To(ts(e,t,n)),i=r[0],a=tn(i)===`object`&&i.type===`mask`?i.format:null;return[r.map(function(e){return typeof e==`string`||typeof e==`function`?e:e.format}),a]},[e,t,n])}function sc(e,t,n,r){return ut(function(i,a){var o=Y({type:t},a);if(delete o.activeIndex,!e.isValidate(i)||n&&n(i,o))return!0;if((t===`date`||t===`time`)&&r){var s=a&&a.activeIndex===1?`end`:`start`,c=r.disabledTime?.call(r,i,s,{from:o.from})||{},l=c.disabledHours,u=c.disabledMinutes,d=c.disabledSeconds,f=c.disabledMilliseconds,p=r.disabledHours,m=r.disabledMinutes,h=r.disabledSeconds,g=l||p,_=u||m,v=d||h,y=e.getHour(i),b=e.getMinute(i),x=e.getSecond(i),S=e.getMillisecond(i);if(g&&g().includes(y)||_&&_(y).includes(b)||v&&v(y,b).includes(x)||f&&f(y,b,x).includes(S))return!0}return!1})}function cc(e){var t=arguments.length>1&&arguments[1]!==void 0&&arguments[1];return Z.useMemo(function(){var n=e&&To(e);return t&&n&&(n[1]=n[1]||n[0]),n},[e,t])}function lc(e,t){var n=e.generateConfig,r=e.locale,i=e.picker,a=i===void 0?`date`:i,o=e.prefixCls,s=o===void 0?`rc-picker`:o,c=e.styles,l=c===void 0?{}:c,u=e.classNames,d=u===void 0?{}:u,f=e.order,p=f===void 0||f,m=e.components,h=m===void 0?{}:m,g=e.inputRender,_=e.allowClear,v=e.clearIcon,y=e.needConfirm,b=e.multiple,x=e.format,S=e.inputReadOnly,C=e.disabledDate,w=e.minDate,T=e.maxDate,E=e.showTime,D=e.value,O=e.defaultValue,k=e.pickerValue,A=e.defaultPickerValue,j=cc(D),M=cc(O),N=cc(k),P=cc(A),F=a===`date`&&E?`datetime`:a,I=F===`time`||F===`datetime`,L=I||b,ee=y??I,R=hs(e),te=J(R,4),ne=te[0],re=te[1],ie=te[2],ae=te[3],oe=cs(r,re),se=Z.useMemo(function(){return gs(F,ie,ae,ne,oe)},[F,ie,ae,ne,oe]),z=Z.useMemo(function(){return Y(Y({},e),{},{prefixCls:s,locale:oe,picker:a,styles:l,classNames:d,order:p,components:Y({input:g},h),clearIcon:function(e,t,n){return t===!1?null:(t&&tn(t)===`object`?t:{}).clearIcon||n||Z.createElement(`span`,{className:`${e}-clear-btn`})}(s,_,v),showTime:se,value:j,defaultValue:M,pickerValue:N,defaultPickerValue:P},t?.())},[e]),ce=oc(F,oe,x),B=J(ce,2),V=B[0],le=B[1],ue=function(e,t,n){return typeof e[0]==`function`||n?!0:t}(V,S,b),de=ac(n,r,C,w,T),H=sc(n,a,de,se);return[Z.useMemo(function(){return Y(Y({},z),{},{needConfirm:ee,inputReadOnly:ue,disabledDate:de})},[z,ee,ue,de]),F,L,V,le,H]}function uc(e,t,n){var r=it(t,{value:e}),i=J(r,2),a=i[0],o=i[1],s=Z.useRef(e),c=Z.useRef(),l=function(){cn.cancel(c.current)},u=ut(function(){o(s.current),n&&a!==s.current&&n(s.current)}),d=ut(function(e,t){l(),s.current=e,e||t?u():c.current=cn(u)});return Z.useEffect(function(){return l},[]),[a,d]}function dc(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:[],r=arguments.length>3?arguments[3]:void 0,i=uc(!n.every(function(e){return e})&&e,t||!1,r),a=J(i,2),o=a[0],s=a[1];return[o,function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};(!t.inherit||o)&&s(e,t.force)}]}function fc(e){var t=Z.useRef();return Z.useImperativeHandle(e,function(){return{nativeElement:t.current?.nativeElement,focus:function(e){var n;(n=t.current)==null||n.focus(e)},blur:function(){var e;(e=t.current)==null||e.blur()}}}),t}function pc(e,t){return Z.useMemo(function(){return e||(t?(xe(!1,"`ranges` is deprecated. Please use `presets` instead."),Object.entries(t).map(function(e){var t=J(e,2);return{label:t[0],value:t[1]}})):[])},[e,t])}function mc(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1,r=Z.useRef(t);r.current=t,si(function(){if(e)r.current(e);else{var t=cn(function(){r.current(e)},n);return function(){cn.cancel(t)}}},[e])}function hc(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:[],n=arguments.length>2&&arguments[2]!==void 0&&arguments[2],r=Z.useState(0),i=J(r,2),a=i[0],o=i[1],s=Z.useState(!1),c=J(s,2),l=c[0],u=c[1],d=Z.useRef([]),f=Z.useRef(null);return mc(l||n,function(){l||(d.current=[])}),Z.useEffect(function(){l&&d.current.push(a)},[l,a]),[l,function(e){u(e)},function(e){return e&&(f.current=e),f.current},a,o,function(n){var r=d.current,i=new Set(r.filter(function(e){return n[e]||t[e]})),a=+(r[r.length-1]===0);return i.size>=2||e[a]?null:a},d.current]}function gc(e,t,n,r,i,a){var o=n[n.length-1];return function(s,c){var l=J(e,2),u=l[0],d=l[1],f=Y(Y({},c),{},{from:ns(e,n)});return o===1&&t[0]&&u&&!ec(r,i,u,s,f.type)&&r.isAfter(u,s)||o===0&&t[1]&&d&&!ec(r,i,d,s,f.type)&&r.isAfter(s,d)?!0:a?.(s,f)}}function _c(e,t,n,r){switch(t){case`date`:case`week`:return e.addMonth(n,r);case`month`:case`quarter`:return e.addYear(n,r);case`year`:return e.addYear(n,r*10);case`decade`:return e.addYear(n,r*100);default:return n}}var vc=[];function yc(e,t,n,r,i,a,o,s){var c=arguments.length>8&&arguments[8]!==void 0?arguments[8]:vc,l=arguments.length>9&&arguments[9]!==void 0?arguments[9]:vc,u=arguments.length>10&&arguments[10]!==void 0?arguments[10]:vc,d=arguments.length>11?arguments[11]:void 0,f=arguments.length>12?arguments[12]:void 0,p=arguments.length>13?arguments[13]:void 0,m=o===`time`,h=a||0,g=function(t){var r=e.getNow();return m&&(r=ic(e,r)),c[t]||n[t]||r},_=J(l,2),v=_[0],y=_[1],b=it(function(){return g(0)},{value:v}),x=J(b,2),S=x[0],C=x[1],w=it(function(){return g(1)},{value:y}),T=J(w,2),E=T[0],D=T[1],O=Z.useMemo(function(){var t=[S,E][h];return m?t:ic(e,t,u[h])},[m,S,E,h,e,u]),k=function(n){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:`panel`;(0,[C,D][h])(n);var a=[S,E];a[h]=n,!d||ec(e,t,S,a[0],o)&&ec(e,t,E,a[1],o)||d(a,{source:i,range:h===1?`end`:`start`,mode:r})},A=function(n,r){if(s){var i={date:`month`,week:`month`,month:`year`,quarter:`year`}[o];if(i&&!ec(e,t,n,r,i)||o===`year`&&n&&Math.floor(e.getYear(n)/10)!==Math.floor(e.getYear(r)/10))return _c(e,o,r,-1)}return r},j=Z.useRef(null);return wt(function(){if(i&&!c[h]){var t=m?null:e.getNow();if(j.current!==null&&j.current!==h?t=[S,E][h^1]:n[h]?t=h===0?n[0]:A(n[0],n[1]):n[h^1]&&(t=n[h^1]),t){f&&e.isAfter(f,t)&&(t=f);var r=s?_c(e,o,t,1):t;p&&e.isAfter(r,p)&&(t=s?_c(e,o,p,-1):p),k(t,`reset`)}}},[i,h,n[h]]),Z.useEffect(function(){j.current=i?h:null},[i,h]),wt(function(){i&&c&&c[h]&&k(c[h],`reset`)},[i,h]),[O,k]}function bc(e,t){var n=Z.useRef(e),r=Z.useState({}),i=J(r,2)[1],a=function(e){return e&&t!==void 0?t:n.current};return[a,function(e){n.current=e,i({})},a(!0)]}var xc=[];function Sc(e,t,n){return[function(r){return r.map(function(r){return rc(r,{generateConfig:e,locale:t,format:n[0]})})},function(t,n){for(var r=Math.max(t.length,n.length),i=-1,a=0;a<r;a+=1){var o=t[a]||null,s=n[a]||null;if(o!==s&&!Ts(e,o,s)){i=a;break}}return[i<0,i!==0]}]}function Cc(e,t){return gn(e).sort(function(e,n){return t.isAfter(e,n)?1:-1})}function wc(e){var t=bc(e),n=J(t,2),r=n[0],i=n[1],a=ut(function(){i(e)});return Z.useEffect(function(){a()},[e]),[r,i]}function Tc(e,t,n,r,i,a,o,s,c){var l=it(a,{value:o}),u=J(l,2),d=u[0],f=u[1],p=d||xc,m=wc(p),h=J(m,2),g=h[0],_=h[1],v=Sc(e,t,n),y=J(v,2),b=y[0],x=y[1];return[p,f,g,ut(function(t){var n=gn(t);if(r)for(var a=0;a<2;a+=1)n[a]=n[a]||null;else i&&(n=Cc(n.filter(function(e){return e}),e));var o=x(g(),n),c=J(o,2),l=c[0],u=c[1];if(!l&&(_(n),s)){var d=b(n);s(n,d,{range:u?`end`:`start`})}}),function(){c&&c(g())}]}function Ec(e,t,n,r,i,a,o,s,c,l){var u=e.generateConfig,d=e.locale,f=e.picker,p=e.onChange,m=e.allowEmpty,h=e.order,g=!a.some(function(e){return e})&&h,_=Sc(u,d,o),v=J(_,2),y=v[0],b=v[1],x=bc(t),S=J(x,2),C=S[0],w=S[1],T=ut(function(){w(t)});Z.useEffect(function(){T()},[t]);var E=ut(function(e){var r=e===null,o=gn(e||C());if(r)for(var s=Math.max(a.length,o.length),c=0;c<s;c+=1)a[c]||(o[c]=null);g&&o[0]&&o[1]&&(o=Cc(o,u)),i(o);var _=J(o,2),v=_[0],x=_[1],S=!v,w=!x,T=!m||(!S||m[0])&&(!w||m[1]),E=!h||S||w||ec(u,d,v,x,f)||u.isAfter(x,v),D=(!v||!l(v,{activeIndex:0}))&&(!x||!l(x,{from:v,activeIndex:1})),O=r||T&&E&&D;if(O){n(o);var k=b(o,t),A=J(k,1)[0];p&&!A&&p(r&&o.every(function(e){return!e})?null:o,y(o))}return O}),D=ut(function(e,t){w(Eo(C(),e,r()[e])),t&&E()}),O=!s&&!c;return mc(!O,function(){O&&(E(),i(t),T())},2),[D,E]}function el(e,t,n,r,i){return t!==`date`&&t!==`time`?!1:n===void 0?r===void 0?!i&&(e===`date`||e===`time`):r:n}function tl(e,t,n,r,i,a){var o=e;function s(e,t,n){var r=a[e](o),i=n.find(function(e){return e.value===r});if(!i||i.disabled){var s=n.filter(function(e){return!e.disabled}),c=gn(s).reverse().find(function(e){return e.value<=r})||s[0];c&&(r=c.value,o=a[t](o,r))}return r}var c=s(`getHour`,`setHour`,t()),l=s(`getMinute`,`setMinute`,n(c));return s(`getMillisecond`,`setMillisecond`,i(c,l,s(`getSecond`,`setSecond`,r(c,l)))),o}function nl(){return[]}function rl(e,t){for(var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1,r=arguments.length>3&&arguments[3]!==void 0&&arguments[3],i=arguments.length>4&&arguments[4]!==void 0?arguments[4]:[],a=arguments.length>5&&arguments[5]!==void 0?arguments[5]:2,o=[],s=n>=1?n|0:1,c=e;c<=t;c+=s){var l=i.includes(c);l&&r||o.push({label:wo(c,a),value:c,disabled:l})}return o}function il(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=arguments.length>2?arguments[2]:void 0,r=t||{},i=r.use12Hours,a=r.hourStep,o=a===void 0?1:a,s=r.minuteStep,c=s===void 0?1:s,l=r.secondStep,u=l===void 0?1:l,d=r.millisecondStep,f=d===void 0?100:d,p=r.hideDisabledOptions,m=r.disabledTime,h=r.disabledHours,g=r.disabledMinutes,_=r.disabledSeconds,v=Z.useMemo(function(){return n||e.getNow()},[n,e]),y=Z.useCallback(function(e){var t=m?.(e)||{};return[t.disabledHours||h||nl,t.disabledMinutes||g||nl,t.disabledSeconds||_||nl,t.disabledMilliseconds||nl]},[m,h,g,_]),b=Z.useMemo(function(){return y(v)},[v,y]),x=J(b,4),S=x[0],C=x[1],w=x[2],T=x[3],E=Z.useCallback(function(e,t,n,r){var a=rl(0,23,o,p,e());return[i?a.map(function(e){return Y(Y({},e),{},{label:wo(e.value%12||12,2)})}):a,function(e){return rl(0,59,c,p,t(e))},function(e,t){return rl(0,59,u,p,n(e,t))},function(e,t,n){return rl(0,999,f,p,r(e,t,n),3)}]},[p,o,i,f,c,u]),D=Z.useMemo(function(){return E(S,C,w,T)},[E,S,C,w,T]),O=J(D,4),k=O[0],A=O[1],j=O[2],M=O[3];return[function(t,n){var r=function(){return k},i=A,a=j,o=M;if(n){var s=y(n),c=J(s,4),l=E(c[0],c[1],c[2],c[3]),u=J(l,4),d=u[0],f=u[1],p=u[2],m=u[3];r=function(){return d},i=f,a=p,o=m}return tl(t,r,i,a,o,e)},k,A,j,M]}function al(e){var t=e.mode,n=e.internalMode,r=e.renderExtraFooter,i=e.showNow,a=e.showTime,o=e.onSubmit,s=e.onNow,c=e.invalid,l=e.needConfirm,u=e.generateConfig,d=e.disabledDate,f=Z.useContext(xo),p=f.prefixCls,m=f.locale,h=f.button,g=h===void 0?`button`:h,_=u.getNow(),v=il(u,a,_),y=J(v,1)[0],b=r?.(t),x=d(_,{type:t}),S=function(){x||s(y(_))},C=`${p}-now`,w=`${C}-btn`,T=i&&Z.createElement(`li`,{className:C},Z.createElement(`a`,{className:(0,vo.default)(w,x&&`${w}-disabled`),"aria-disabled":x,onClick:S},n===`date`?m.today:m.now)),E=l&&Z.createElement(`li`,{className:`${p}-ok`},Z.createElement(g,{disabled:c,onClick:o},m.ok)),D=(T||E)&&Z.createElement(`ul`,{className:`${p}-ranges`},T,E);return!b&&!D?null:Z.createElement(`div`,{className:`${p}-footer`},b&&Z.createElement(`div`,{className:`${p}-footer-extra`},b),D)}function ol(e,t,n){return function(r,i){var a=r.findIndex(function(r){return ec(e,t,r,i,n)});if(a===-1)return[].concat(gn(r),[i]);var o=gn(r);return o.splice(a,1),o}}var sl=Z.createContext(null);function cl(){return Z.useContext(sl)}function ll(e,t){var n=e.prefixCls,r=e.generateConfig,i=e.locale,a=e.disabledDate,o=e.minDate,s=e.maxDate,c=e.cellRender,l=e.hoverValue,u=e.hoverRangeValue,d=e.onHover,f=e.values,p=e.pickerValue,m=e.onSelect,h=e.prevIcon,g=e.nextIcon,_=e.superPrevIcon,v=e.superNextIcon,y=r.getNow();return[{now:y,values:f,pickerValue:p,prefixCls:n,disabledDate:a,minDate:o,maxDate:s,cellRender:c,hoverValue:l,hoverRangeValue:u,onHover:d,locale:i,generateConfig:r,onSelect:m,panelType:t,prevIcon:h,nextIcon:g,superPrevIcon:_,superNextIcon:v},y]}var ul=Z.createContext({});function dl(e){for(var t=e.rowNum,n=e.colNum,r=e.baseDate,i=e.getCellDate,a=e.prefixColumn,o=e.rowClassName,s=e.titleFormat,c=e.getCellText,l=e.getCellClassName,u=e.headerCells,d=e.cellSelection,f=d===void 0||d,p=e.disabledDate,m=cl(),h=m.prefixCls,g=m.panelType,_=m.now,v=m.disabledDate,y=m.cellRender,b=m.onHover,x=m.hoverValue,S=m.hoverRangeValue,C=m.generateConfig,w=m.values,T=m.locale,E=m.onSelect,D=p||v,O=`${h}-cell`,k=Z.useContext(ul).onCellDblClick,A=function(e){return w.some(function(t){return t&&ec(C,T,e,t,g)})},j=[],M=0;M<t;M+=1){for(var N=[],P=void 0,F=function(){var e=i(r,M*n+I),t=D?.(e,{type:g});I===0&&(P=e,a&&N.push(a(P)));var o=!1,u=!1,d=!1;if(f&&S){var p=J(S,2),m=p[0],v=p[1];o=tc(C,m,v,e),u=ec(C,T,e,m,g),d=ec(C,T,e,v,g)}var w=s?rc(e,{locale:T,format:s,generateConfig:C}):void 0,j=Z.createElement(`div`,{className:`${O}-inner`},c(e));N.push(Z.createElement(`td`,{key:I,title:w,className:(0,vo.default)(O,Y(X(X(X(X(X(X({},`${O}-disabled`,t),`${O}-hover`,(x||[]).some(function(t){return ec(C,T,e,t,g)})),`${O}-in-range`,o&&!u&&!d),`${O}-range-start`,u),`${O}-range-end`,d),`${h}-cell-selected`,!S&&g!==`week`&&A(e)),l(e))),onClick:function(){t||E(e)},onDoubleClick:function(){!t&&k&&k()},onMouseEnter:function(){t||b?.(e)},onMouseLeave:function(){t||b?.(null)}},y?y(e,{prefixCls:h,originNode:j,today:_,type:g,locale:T}):j))},I=0;I<n;I+=1)F();j.push(Z.createElement(`tr`,{key:M,className:o?.(P)},N))}return Z.createElement(`div`,{className:`${h}-body`},Z.createElement(`table`,{className:`${h}-content`},u&&Z.createElement(`thead`,null,Z.createElement(`tr`,null,u)),Z.createElement(`tbody`,null,j)))}var fl={visibility:`hidden`};function pl(e){var t=e.offset,n=e.superOffset,r=e.onChange,i=e.getStart,a=e.getEnd,o=e.children,s=cl(),c=s.prefixCls,l=s.prevIcon,u=l===void 0?`‹`:l,d=s.nextIcon,f=d===void 0?`›`:d,p=s.superPrevIcon,m=p===void 0?`«`:p,h=s.superNextIcon,g=h===void 0?`»`:h,_=s.minDate,v=s.maxDate,y=s.generateConfig,b=s.locale,x=s.pickerValue,S=s.panelType,C=`${c}-header`,w=Z.useContext(ul),T=w.hidePrev,E=w.hideNext,D=w.hideHeader,O=Z.useMemo(function(){return!_||!t||!a?!1:!nc(y,b,a(t(-1,x)),_,S)},[_,t,x,a,y,b,S]),k=Z.useMemo(function(){return!_||!n||!a?!1:!nc(y,b,a(n(-1,x)),_,S)},[_,n,x,a,y,b,S]),A=Z.useMemo(function(){return!v||!t||!i?!1:!nc(y,b,v,i(t(1,x)),S)},[v,t,x,i,y,b,S]),j=Z.useMemo(function(){return!v||!n||!i?!1:!nc(y,b,v,i(n(1,x)),S)},[v,n,x,i,y,b,S]),M=function(e){t&&r(t(e,x))},N=function(e){n&&r(n(e,x))};if(D)return null;var P=`${C}-prev-btn`,F=`${C}-next-btn`,I=`${C}-super-prev-btn`,L=`${C}-super-next-btn`;return Z.createElement(`div`,{className:C},n&&Z.createElement(`button`,{type:`button`,"aria-label":`super-prev-year`,onClick:function(){return N(-1)},tabIndex:-1,className:(0,vo.default)(I,k&&`${I}-disabled`),disabled:k,style:T?fl:{}},m),t&&Z.createElement(`button`,{type:`button`,"aria-label":`prev-year`,onClick:function(){return M(-1)},tabIndex:-1,className:(0,vo.default)(P,O&&`${P}-disabled`),disabled:O,style:T?fl:{}},u),Z.createElement(`div`,{className:`${C}-view`},o),t&&Z.createElement(`button`,{type:`button`,"aria-label":`next-year`,onClick:function(){return M(1)},tabIndex:-1,className:(0,vo.default)(F,A&&`${F}-disabled`),disabled:A,style:E?fl:{}},f),n&&Z.createElement(`button`,{type:`button`,"aria-label":`super-next-year`,onClick:function(){return N(1)},tabIndex:-1,className:(0,vo.default)(L,j&&`${L}-disabled`),disabled:j,style:E?fl:{}},g))}function ml(e){var t=e.prefixCls,n=e.panelName,r=n===void 0?`date`:n,i=e.locale,a=e.generateConfig,o=e.pickerValue,s=e.onPickerValueChange,c=e.onModeChange,l=e.mode,u=l===void 0?`date`:l,d=e.disabledDate,f=e.onSelect,p=e.onHover,m=e.showWeek,h=`${t}-${r}-panel`,g=`${t}-cell`,_=u===`week`,v=ll(e,u),y=J(v,2),b=y[0],x=y[1],S=a.locale.getWeekFirstDay(i.locale),C=a.setDate(o,1),w=function(e,t,n){var r=t.locale.getWeekFirstDay(e),i=t.setDate(n,1),a=t.getWeekDay(i),o=t.addDate(i,r-a);return t.getMonth(o)===t.getMonth(n)&&t.getDate(o)>1&&(o=t.addDate(o,-7)),o}(i.locale,a,C),T=a.getMonth(o),E=_||m?function(e){var t=d?.(e,{type:`week`});return Z.createElement(`td`,{key:`week`,className:(0,vo.default)(g,`${g}-week`,X({},`${g}-disabled`,t)),onClick:function(){t||f(e)},onMouseEnter:function(){t||p?.(e)},onMouseLeave:function(){t||p?.(null)}},Z.createElement(`div`,{className:`${g}-inner`},a.locale.getWeek(i.locale,e)))}:null,D=[],O=i.shortWeekDays||(a.locale.getShortWeekDays?a.locale.getShortWeekDays(i.locale):[]);E&&D.push(Z.createElement(`th`,{key:`empty`,"aria-label":`empty cell`}));for(var k=0;k<7;k+=1)D.push(Z.createElement(`th`,{key:k},O[(k+S)%7]));var A=function(e,t){return a.addDate(e,t)},j=function(e){return rc(e,{locale:i,format:i.cellDateFormat,generateConfig:a})},M=function(e){return X(X({},`${t}-cell-in-view`,Ss(a,e,o)),`${t}-cell-today`,Cs(a,e,x))},N=i.shortMonths||(a.locale.getShortMonths?a.locale.getShortMonths(i.locale):[]),P=Z.createElement(`button`,{type:`button`,"aria-label":`year panel`,key:`year`,onClick:function(){c(`year`,o)},tabIndex:-1,className:`${t}-year-btn`},rc(o,{locale:i,format:i.yearFormat,generateConfig:a})),F=Z.createElement(`button`,{type:`button`,"aria-label":`month panel`,key:`month`,onClick:function(){c(`month`,o)},tabIndex:-1,className:`${t}-month-btn`},i.monthFormat?rc(o,{locale:i,format:i.monthFormat,generateConfig:a}):N[T]),I=i.monthBeforeYear?[F,P]:[P,F];return Z.createElement(sl.Provider,{value:b},Z.createElement(`div`,{className:(0,vo.default)(h,m&&`${h}-show-week`)},Z.createElement(pl,{offset:function(e){return a.addMonth(o,e)},superOffset:function(e){return a.addYear(o,e)},onChange:s,getStart:function(e){return a.setDate(e,1)},getEnd:function(e){var t=a.setDate(e,1);return t=a.addMonth(t,1),a.addDate(t,-1)}},I),Z.createElement(dl,B({titleFormat:i.fieldDateFormat},e,{colNum:7,rowNum:6,baseDate:w,headerCells:D,getCellDate:A,getCellText:j,getCellClassName:M,prefixColumn:E,cellSelection:!_}))))}var hl=1/3;function gl(e,t){var n=Z.useRef(!1),r=Z.useRef(null),i=Z.useRef(null),a=function(){return n.current},s=function(){cn.cancel(r.current),n.current=!1},c=Z.useRef();return[ut(function(){var a=e.current;if(i.current=null,c.current=0,a){var l=a.querySelector(`[data-value="${t}"]`),u=a.querySelector(`li`);l&&u&&function e(){s(),n.current=!0,c.current+=1;var t=a.scrollTop,d=u.offsetTop,f=l.offsetTop,p=f-d;if(f===0&&l!==u||!o(a))c.current<=5&&(r.current=cn(e));else{var m=t+(p-t)*hl,h=Math.abs(p-m);i.current!==null&&i.current<h?s():(i.current=h,h<=1?(a.scrollTop=p,s()):(a.scrollTop=m,r.current=cn(e)))}}()}}),s,a]}var _l=300;function vl(e){var t=e.units,n=e.value,r=e.optionalValue,i=e.type,a=e.onChange,o=e.onDblClick,s=e.changeOnScroll,c=cl(),l=c.prefixCls,u=c.cellRender,d=c.now,f=c.locale,p=`${l}-time-panel`,m=`${l}-time-panel-cell`,h=Z.useRef(null),g=Z.useRef(),_=function(){clearTimeout(g.current)},v=gl(h,n??r),y=J(v,3),b=y[0],x=y[1],S=y[2];wt(function(){return b(),_(),function(){x(),_()}},[n,r,t]);var C=function(e){_();var n=e.target;!S()&&s&&(g.current=setTimeout(function(){var e=h.current,r=e.querySelector(`li`).offsetTop,i=Array.from(e.querySelectorAll(`li`)).map(function(e){return e.offsetTop-r}).map(function(e,r){return t[r].disabled?2**53-1:Math.abs(e-n.scrollTop)}),o=Math.min.apply(Math,gn(i)),s=t[i.findIndex(function(e){return e===o})];s&&!s.disabled&&a(s.value)},_l))},w=`${p}-column`;return Z.createElement(`ul`,{className:w,ref:h,"data-type":i,onScroll:C},t.map(function(e){var t=e.label,r=e.value,s=e.disabled,c=Z.createElement(`div`,{className:`${m}-inner`},t);return Z.createElement(`li`,{key:r,className:(0,vo.default)(m,X(X({},`${m}-selected`,n===r),`${m}-disabled`,s)),onClick:function(){s||a(r)},onDoubleClick:function(){!s&&o&&o()},"data-value":r},u?u(r,{prefixCls:l,originNode:c,today:d,type:`time`,subType:i,locale:f}):c)}))}function yl(e){return e<12}function bl(e){var t=e.showHour,n=e.showMinute,r=e.showSecond,i=e.showMillisecond,a=e.use12Hours,o=e.changeOnScroll,s=cl(),c=s.prefixCls,l=s.values,u=s.generateConfig,d=s.locale,f=s.onSelect,p=s.pickerValue,m=l?.[0]||null,h=Z.useContext(ul).onCellDblClick,g=il(u,e,m),_=J(g,5),v=_[0],y=_[1],b=_[2],x=_[3],S=_[4],C=function(e){return[m&&u[e](m),p&&u[e](p)]},w=C(`getHour`),T=J(w,2),E=T[0],D=T[1],O=C(`getMinute`),k=J(O,2),A=k[0],j=k[1],M=C(`getSecond`),N=J(M,2),P=N[0],F=N[1],I=C(`getMillisecond`),L=J(I,2),ee=L[0],R=L[1],te=E===null?null:yl(E)?`am`:`pm`,ne=Z.useMemo(function(){return a?yl(E)?y.filter(function(e){return yl(e.value)}):y.filter(function(e){return!yl(e.value)}):y},[E,y,a]),re=function(e,t){var n,r=e.filter(function(e){return!e.disabled});return t??(r==null||(n=r[0])==null?void 0:n.value)},ie=re(y,E),ae=Z.useMemo(function(){return b(ie)},[b,ie]),oe=re(ae,A),se=Z.useMemo(function(){return x(ie,oe)},[x,ie,oe]),z=re(se,P),ce=Z.useMemo(function(){return S(ie,oe,z)},[S,ie,oe,z]),V=re(ce,ee),le=Z.useMemo(function(){if(!a)return[];var e=u.getNow(),t=u.setHour(e,6),n=u.setHour(e,18),r=function(e,t){var n=d.cellMeridiemFormat;return n?rc(e,{generateConfig:u,locale:d,format:n}):t};return[{label:r(t,`AM`),value:`am`,disabled:y.every(function(e){return e.disabled||!yl(e.value)})},{label:r(n,`PM`),value:`pm`,disabled:y.every(function(e){return e.disabled||yl(e.value)})}]},[y,a,u,d]),ue=function(e){f(v(e))},de=Z.useMemo(function(){var e=m||p||u.getNow(),t=function(e){return e!=null};return t(E)?(e=u.setHour(e,E),e=u.setMinute(e,A),e=u.setSecond(e,P),e=u.setMillisecond(e,ee)):t(D)?(e=u.setHour(e,D),e=u.setMinute(e,j),e=u.setSecond(e,F),e=u.setMillisecond(e,R)):t(ie)&&(e=u.setHour(e,ie),e=u.setMinute(e,oe),e=u.setSecond(e,z),e=u.setMillisecond(e,V)),e},[m,p,E,A,P,ee,ie,oe,z,V,D,j,F,R,u]),H=function(e){ue(u.setHour(de,e))},fe=function(e){ue(u.setMinute(de,e))},pe=function(e){ue(u.setSecond(de,e))},me=function(e){ue(u.setMillisecond(de,e))},he=function(e){e===`am`&&!yl(E)?ue(u.setHour(de,E-12)):e===`pm`&&yl(E)&&ue(u.setHour(de,E+12))},U={onDblClick:h,changeOnScroll:o};return Z.createElement(`div`,{className:`${c}-content`},t&&Z.createElement(vl,B({units:ne,value:E,optionalValue:D,type:`hour`,onChange:H},U)),n&&Z.createElement(vl,B({units:ae,value:A,optionalValue:j,type:`minute`,onChange:fe},U)),r&&Z.createElement(vl,B({units:se,value:P,optionalValue:F,type:`second`,onChange:pe},U)),i&&Z.createElement(vl,B({units:ce,value:ee,optionalValue:R,type:`millisecond`,onChange:me},U)),a&&Z.createElement(vl,B({units:le,value:te,type:`meridiem`,onChange:he},U)))}function xl(e){var t=e.prefixCls,n=e.value,r=e.locale,i=e.generateConfig,a=e.showTime,o=(a||{}).format,s=`${t}-time-panel`,c=ll(e,`time`),l=J(c,1)[0];return Z.createElement(sl.Provider,{value:l},Z.createElement(`div`,{className:(0,vo.default)(s)},Z.createElement(pl,null,n?rc(n,{locale:r,format:o,generateConfig:i}):`\xA0`),Z.createElement(bl,a)))}var Sl={date:ml,datetime:function(e){var t=e.prefixCls,n=e.generateConfig,r=e.showTime,i=e.onSelect,a=e.value,o=e.pickerValue,s=e.onHover,c=`${t}-datetime-panel`,l=il(n,r),u=J(l,1)[0],d=function(e){return a?ic(n,e,a):ic(n,e,o)};return Z.createElement(`div`,{className:c},Z.createElement(ml,B({},e,{onSelect:function(e){var t=d(e);i(u(t,t))},onHover:function(e){s?.(e&&d(e))}})),Z.createElement(xl,e))},week:function(e){var t=e.prefixCls,n=e.generateConfig,r=e.locale,i=e.value,a=e.hoverValue,o=e.hoverRangeValue,s=r.locale,c=`${t}-week-panel-row`;return Z.createElement(ml,B({},e,{mode:`week`,panelName:`week`,rowClassName:function(e){var t={};if(o){var r=J(o,2),l=r[0],u=r[1],d=Es(n,s,l,e),f=Es(n,s,u,e);t[`${c}-range-start`]=d,t[`${c}-range-end`]=f,t[`${c}-range-hover`]=!d&&!f&&tc(n,l,u,e)}return a&&(t[`${c}-hover`]=a.some(function(t){return Es(n,s,e,t)})),(0,vo.default)(c,X({},`${c}-selected`,!o&&Es(n,s,i,e)),t)}}))},month:function(e){var t=e.prefixCls,n=e.locale,r=e.generateConfig,i=e.pickerValue,a=e.disabledDate,o=e.onPickerValueChange,s=e.onModeChange,c=`${t}-month-panel`,l=ll(e,`month`),u=J(l,1)[0],d=r.setMonth(i,0),f=n.shortMonths||(r.locale.getShortMonths?r.locale.getShortMonths(n.locale):[]),p=function(e,t){return r.addMonth(e,t)},m=function(e){var t=r.getMonth(e);return n.monthFormat?rc(e,{locale:n,format:n.monthFormat,generateConfig:r}):f[t]},h=function(){return X({},`${t}-cell-in-view`,!0)},g=a?function(e,t){var n=r.setDate(e,1),i=r.setMonth(n,r.getMonth(n)+1),o=r.addDate(i,-1);return a(n,t)&&a(o,t)}:null,_=Z.createElement(`button`,{type:`button`,key:`year`,"aria-label":`year panel`,onClick:function(){s(`year`)},tabIndex:-1,className:`${t}-year-btn`},rc(i,{locale:n,format:n.yearFormat,generateConfig:r}));return Z.createElement(sl.Provider,{value:u},Z.createElement(`div`,{className:c},Z.createElement(pl,{superOffset:function(e){return r.addYear(i,e)},onChange:o,getStart:function(e){return r.setMonth(e,0)},getEnd:function(e){return r.setMonth(e,11)}},_),Z.createElement(dl,B({},e,{disabledDate:g,titleFormat:n.fieldMonthFormat,colNum:3,rowNum:4,baseDate:d,getCellDate:p,getCellText:m,getCellClassName:h}))))},quarter:function(e){var t=e.prefixCls,n=e.locale,r=e.generateConfig,i=e.pickerValue,a=e.onPickerValueChange,o=e.onModeChange,s=`${t}-quarter-panel`,c=ll(e,`quarter`),l=J(c,1)[0],u=r.setMonth(i,0),d=function(e,t){return r.addMonth(e,t*3)},f=function(e){return rc(e,{locale:n,format:n.cellQuarterFormat,generateConfig:r})},p=function(){return X({},`${t}-cell-in-view`,!0)},m=Z.createElement(`button`,{type:`button`,key:`year`,"aria-label":`year panel`,onClick:function(){o(`year`)},tabIndex:-1,className:`${t}-year-btn`},rc(i,{locale:n,format:n.yearFormat,generateConfig:r}));return Z.createElement(sl.Provider,{value:l},Z.createElement(`div`,{className:s},Z.createElement(pl,{superOffset:function(e){return r.addYear(i,e)},onChange:a,getStart:function(e){return r.setMonth(e,0)},getEnd:function(e){return r.setMonth(e,11)}},m),Z.createElement(dl,B({},e,{titleFormat:n.fieldQuarterFormat,colNum:4,rowNum:1,baseDate:u,getCellDate:d,getCellText:f,getCellClassName:p}))))},year:function(e){var t=e.prefixCls,n=e.locale,r=e.generateConfig,i=e.pickerValue,a=e.disabledDate,o=e.onPickerValueChange,s=e.onModeChange,c=`${t}-year-panel`,l=ll(e,`year`),u=J(l,1)[0],d=function(e){var t=Math.floor(r.getYear(i)/10)*10;return r.setYear(e,t)},f=function(e){var t=d(e);return r.addYear(t,9)},p=d(i),m=f(i),h=r.addYear(p,-1),g=function(e,t){return r.addYear(e,t)},_=function(e){return rc(e,{locale:n,format:n.cellYearFormat,generateConfig:r})},v=function(e){return X({},`${t}-cell-in-view`,ys(r,e,p)||ys(r,e,m)||tc(r,p,m,e))},y=a?function(e,t){var n=r.setMonth(e,0),i=r.setDate(n,1),o=r.setMonth(e,r.getMonth(e)+1),s=r.addDate(o,-1);return a(i,t)&&a(s,t)}:null,b=Z.createElement(`button`,{type:`button`,key:`decade`,"aria-label":`decade panel`,onClick:function(){s(`decade`)},tabIndex:-1,className:`${t}-decade-btn`},rc(p,{locale:n,format:n.yearFormat,generateConfig:r}),`-`,rc(m,{locale:n,format:n.yearFormat,generateConfig:r}));return Z.createElement(sl.Provider,{value:u},Z.createElement(`div`,{className:c},Z.createElement(pl,{superOffset:function(e){return r.addYear(i,e*10)},onChange:o,getStart:d,getEnd:f},b),Z.createElement(dl,B({},e,{disabledDate:y,titleFormat:n.fieldYearFormat,colNum:3,rowNum:4,baseDate:h,getCellDate:g,getCellText:_,getCellClassName:v}))))},decade:function(e){var t=e.prefixCls,n=e.locale,r=e.generateConfig,i=e.pickerValue,a=e.disabledDate,o=e.onPickerValueChange,s=`${t}-decade-panel`,c=ll(e,`decade`),l=J(c,1)[0],u=function(e){var t=Math.floor(r.getYear(i)/100)*100;return r.setYear(e,t)},d=function(e){var t=u(e);return r.addYear(t,99)},f=u(i),p=d(i),m=r.addYear(f,-10),h=function(e,t){return r.addYear(e,t*10)},g=function(e){var t=n.cellYearFormat;return`${rc(e,{locale:n,format:t,generateConfig:r})}-${rc(r.addYear(e,9),{locale:n,format:t,generateConfig:r})}`},_=function(e){return X({},`${t}-cell-in-view`,vs(r,e,f)||vs(r,e,p)||tc(r,f,p,e))},v=a?function(e,t){var n=r.setDate(e,1),i=r.setMonth(n,0),o=r.setYear(i,Math.floor(r.getYear(i)/10)*10),s=r.addYear(o,10),c=r.addDate(s,-1);return a(o,t)&&a(c,t)}:null,y=`${rc(f,{locale:n,format:n.yearFormat,generateConfig:r})}-${rc(p,{locale:n,format:n.yearFormat,generateConfig:r})}`;return Z.createElement(sl.Provider,{value:l},Z.createElement(`div`,{className:s},Z.createElement(pl,{superOffset:function(e){return r.addYear(i,e*100)},onChange:o,getStart:u,getEnd:d},y),Z.createElement(dl,B({},e,{disabledDate:v,colNum:3,rowNum:4,baseDate:m,getCellDate:h,getCellText:g,getCellClassName:_}))))},time:xl},Cl=Z.memo(Z.forwardRef(function(e,t){var n=e.locale,r=e.generateConfig,i=e.direction,a=e.prefixCls,o=e.tabIndex,s=o===void 0?0:o,c=e.multiple,l=e.defaultValue,u=e.value,d=e.onChange,f=e.onSelect,p=e.defaultPickerValue,m=e.pickerValue,h=e.onPickerValueChange,g=e.mode,_=e.onPanelChange,v=e.picker,y=v===void 0?`date`:v,b=e.showTime,x=e.hoverValue,S=e.hoverRangeValue,C=e.cellRender,w=e.dateRender,T=e.monthCellRender,E=e.components,D=E===void 0?{}:E,O=e.hideHeader,k=Z.useContext(xo)?.prefixCls||a||`rc-picker`,A=Z.useRef();Z.useImperativeHandle(t,function(){return{nativeElement:A.current}});var j=hs(e),M=J(j,4),N=M[0],P=M[1],F=M[2],I=M[3],L=cs(n,P),ee=y===`date`&&b?`datetime`:y,R=Z.useMemo(function(){return gs(ee,F,I,N,L)},[ee,F,I,N,L]),te=r.getNow(),ne=it(y,{value:g,postState:function(e){return e||`date`}}),re=J(ne,2),ie=re[0],ae=re[1],oe=ie===`date`&&R?`datetime`:ie,se=ol(r,n,ee),z=it(l,{value:u}),ce=J(z,2),V=ce[0],le=ce[1],ue=Z.useMemo(function(){var e=To(V).filter(function(e){return e});return c?e:e.slice(0,1)},[V,c]),de=ut(function(e){le(e),d&&(e===null||ue.length!==e.length||ue.some(function(t,i){return!ec(r,n,t,e[i],ee)}))&&d?.(c?e:e[0])}),H=ut(function(e){f?.(e),ie===y&&de(c?se(ue,e):[e])}),fe=it(p||ue[0]||te,{value:m}),pe=J(fe,2),me=pe[0],he=pe[1];Z.useEffect(function(){ue[0]&&!m&&he(ue[0])},[ue[0]]);var U=function(e,t){_?.(e||m,t||ie)},ge=function(e){var t=arguments.length>1&&arguments[1]!==void 0&&arguments[1];he(e),h?.(e),t&&U(e)},_e=function(e,t){ae(e),t&&ge(t),U(t,e)},ve=function(e){if(H(e),ge(e),ie!==y){var t=[`decade`,`year`],n=[].concat(t,[`month`]),r={quarter:[].concat(t,[`quarter`]),week:[].concat(gn(n),[`week`]),date:[].concat(gn(n),[`date`])}[y]||n,i=r[r.indexOf(ie)+1];i&&_e(i,e)}},ye=Z.useMemo(function(){var e,t;if(Array.isArray(S)){var n=J(S,2);e=n[0],t=n[1]}else e=S;return!e&&!t?null:(e||=t,t||=e,r.isAfter(e,t)?[t,e]:[e,t])},[S,r]),be=is(C,w,T),xe=D[oe]||Sl[oe]||ml,Se=Z.useContext(ul),Ce=Z.useMemo(function(){return Y(Y({},Se),{},{hideHeader:O})},[Se,O]),we=`${k}-panel`,Te=es(e,[`showWeek`,`prevIcon`,`nextIcon`,`superPrevIcon`,`superNextIcon`,`disabledDate`,`minDate`,`maxDate`,`onHover`]);return Z.createElement(ul.Provider,{value:Ce},Z.createElement(`div`,{ref:A,tabIndex:s,className:(0,vo.default)(we,X({},`${we}-rtl`,i===`rtl`))},Z.createElement(xe,B({},Te,{showTime:R,prefixCls:k,locale:L,generateConfig:r,onModeChange:_e,pickerValue:me,onPickerValueChange:function(e){ge(e,!0)},value:ue[0],onSelect:ve,values:ue,cellRender:be,hoverRangeValue:ye,hoverValue:x}))))}));function wl(e){var t=e.picker,n=e.multiplePanel,r=e.pickerValue,i=e.onPickerValueChange,a=e.needConfirm,o=e.onSubmit,s=e.range,c=e.hoverValue,l=Z.useContext(xo),u=l.prefixCls,d=l.generateConfig,f=Z.useCallback(function(e,n){return _c(d,t,e,n)},[d,t]),p=Z.useMemo(function(){return f(r,1)},[r,f]),m=function(e){i(f(e,-1))},h={onCellDblClick:function(){a&&o()}},g=t===`time`,_=Y(Y({},e),{},{hoverValue:null,hoverRangeValue:null,hideHeader:g});return s?_.hoverRangeValue=c:_.hoverValue=c,n?Z.createElement(`div`,{className:`${u}-panels`},Z.createElement(ul.Provider,{value:Y(Y({},h),{},{hideNext:!0})},Z.createElement(Cl,_)),Z.createElement(ul.Provider,{value:Y(Y({},h),{},{hidePrev:!0})},Z.createElement(Cl,B({},_,{pickerValue:p,onPickerValueChange:m})))):Z.createElement(ul.Provider,{value:Y({},h)},Z.createElement(Cl,_))}function Tl(e){return typeof e==`function`?e():e}function El(e){var t=e.prefixCls,n=e.presets,r=e.onClick,i=e.onHover;return n.length?Z.createElement(`div`,{className:`${t}-presets`},Z.createElement(`ul`,null,n.map(function(e,t){var n=e.label,a=e.value;return Z.createElement(`li`,{key:t,onClick:function(){r(Tl(a))},onMouseEnter:function(){i(Tl(a))},onMouseLeave:function(){i(null)}},n)}))):null}function eu(e){var t=e.panelRender,n=e.internalMode,r=e.picker,i=e.showNow,a=e.range,o=e.multiple,s=e.activeOffset,c=s===void 0?0:s,l=e.placement,u=e.presets,d=e.onPresetHover,f=e.onPresetSubmit,p=e.onFocus,m=e.onBlur,h=e.onPanelMouseDown,g=e.direction,_=e.value,v=e.onSelect,y=e.isInvalid,b=e.defaultOpenValue,x=e.onOk,S=e.onSubmit,C=Z.useContext(xo).prefixCls,w=`${C}-panel`,T=g===`rtl`,E=Z.useRef(null),D=Z.useRef(null),O=Z.useState(0),k=J(O,2),A=k[0],j=k[1],M=Z.useState(0),N=J(M,2),P=N[0],F=N[1],I=function(e){e.offsetWidth&&j(e.offsetWidth)};Z.useEffect(function(){if(a){var e=E.current?.offsetWidth||0;c<=A-e?F(0):F(c+e-A)}},[A,c,a]);function L(e){return e.filter(function(e){return e})}var ee=Z.useMemo(function(){return L(To(_))},[_]),R=r===`time`&&!ee.length,te=Z.useMemo(function(){return R?L([b]):ee},[R,ee,b]),ne=R?b:ee,re=Z.useMemo(function(){return!te.length||te.some(function(e){return y(e)})},[te,y]),ie=Z.createElement(`div`,{className:`${C}-panel-layout`},Z.createElement(El,{prefixCls:C,presets:u,onClick:f,onHover:d}),Z.createElement(`div`,null,Z.createElement(wl,B({},e,{value:ne})),Z.createElement(al,B({},e,{showNow:!o&&i,invalid:re,onSubmit:function(){R&&v(b),x(),S()}}))));t&&(ie=t(ie));var ae=`${w}-container`,oe=`marginLeft`,se=`marginRight`,z=Z.createElement(`div`,{onMouseDown:h,tabIndex:-1,className:(0,vo.default)(ae,`${C}-${n}-panel-container`),style:X(X({},T?se:oe,P),T?oe:se,`auto`),onFocus:p,onBlur:m},ie);if(a){var ce=bo(yo(l,T),T);z=Z.createElement(`div`,{onMouseDown:h,ref:D,className:(0,vo.default)(`${C}-range-wrapper`,`${C}-${r}-range-wrapper`)},Z.createElement(`div`,{ref:E,className:`${C}-range-arrow`,style:X({},ce,c)}),Z.createElement(Sr,{onResize:I},z))}return z}function tu(e,t){var n=e.format,r=e.maskFormat,i=e.generateConfig,a=e.locale,o=e.preserveInvalidOnBlur,s=e.inputReadOnly,c=e.required,l=e[`aria-required`],u=e.onSubmit,d=e.onFocus,f=e.onBlur,p=e.onInputChange,m=e.onInvalid,h=e.open,g=e.onOpenChange,_=e.onKeyDown,v=e.onChange,y=e.activeHelp,b=e.name,x=e.autoComplete,S=e.id,C=e.value,w=e.invalid,T=e.placeholder,E=e.disabled,D=e.activeIndex,O=e.allHelp,k=e.picker,A=function(e,t){var n=i.locale.parse(a.locale,e,[t]);return n&&i.isValidate(n)?n:null},j=n[0],M=Z.useCallback(function(e){return rc(e,{locale:a,format:j,generateConfig:i})},[a,i,j]),N=Z.useMemo(function(){return C.map(M)},[C,M]),P=Z.useMemo(function(){var e=k===`time`?8:10,t=typeof j==`function`?j(i.getNow()).length:j.length;return Math.max(e,t)+2},[j,k,i]),F=function(e){for(var t=0;t<n.length;t+=1){var r=n[t];if(typeof r==`string`){var i=A(e,r);if(i)return i}}return!1};return[function(n){function i(e){return n===void 0?e:e[n]}var a=z(e,{aria:!0,data:!0}),C=Y(Y({},a),{},{format:r,validateFormat:function(e){return!!F(e)},preserveInvalidOnBlur:o,readOnly:s,required:c,"aria-required":l,name:b,autoComplete:x,size:P,id:i(S),value:i(N)||``,invalid:i(w),placeholder:i(T),active:D===n,helped:O||y&&D===n,disabled:i(E),onFocus:function(e){d(e,n)},onBlur:function(e){f(e,n)},onSubmit:u,onChange:function(e){p();var t=F(e);t?(m(!1,n),v(t,n)):m(!!e,n)},onHelp:function(){g(!0,{index:n})},onKeyDown:function(e){var t=!1;if(_?.(e,function(){t=!0}),!e.defaultPrevented&&!t)switch(e.key){case`Escape`:g(!1,{index:n});break;case`Enter`:h||g(!0)}}},t?.({valueTexts:N}));return Object.keys(C).forEach(function(e){C[e]===void 0&&delete C[e]}),C},M]}var nu=[`onMouseEnter`,`onMouseLeave`];function ru(e){return Z.useMemo(function(){return es(e,nu)},[e])}var iu=[`icon`,`type`],au=[`onClear`];function ou(e){var t=e.icon,n=e.type,r=_r(e,iu),i=Z.useContext(xo).prefixCls;return t?Z.createElement(`span`,B({className:`${i}-${n}`},r),t):null}function su(e){var t=e.onClear,n=_r(e,au);return Z.createElement(ou,B({},n,{type:`clear`,role:`button`,onMouseDown:function(e){e.preventDefault()},onClick:function(e){e.stopPropagation(),t()}}))}var cu=[`YYYY`,`MM`,`DD`,`HH`,`mm`,`ss`,`SSS`],lu=`顧`,uu=function(){function e(t){xn(this,e),X(this,`format`,void 0),X(this,`maskFormat`,void 0),X(this,`cells`,void 0),X(this,`maskCells`,void 0),this.format=t;var n=cu.map(function(e){return`(${e})`}).join(`|`),r=new RegExp(n,`g`);this.maskFormat=t.replace(r,function(e){return lu.repeat(e.length)});var i=RegExp(`(${cu.join(`|`)})`),a=(t.split(i)||[]).filter(function(e){return e}),o=0;this.cells=a.map(function(e){var t=cu.includes(e),n=o,r=o+e.length;return o=r,{text:e,mask:t,start:n,end:r}}),this.maskCells=this.cells.filter(function(e){return e.mask})}return En(e,[{key:`getSelection`,value:function(e){var t=this.maskCells[e]||{},n=t.start,r=t.end;return[n||0,r||0]}},{key:`match`,value:function(e){for(var t=0;t<this.maskFormat.length;t+=1){var n=this.maskFormat[t],r=e[t];if(!r||n!==lu&&n!==r)return!1}return!0}},{key:`size`,value:function(){return this.maskCells.length}},{key:`getMaskCellIndex`,value:function(e){for(var t=2**53-1,n=0,r=0;r<this.maskCells.length;r+=1){var i=this.maskCells[r],a=i.start,o=i.end;if(e>=a&&e<=o)return r;var s=Math.min(Math.abs(e-a),Math.abs(e-o));s<t&&(t=s,n=r)}return n}}]),e}(),du=[`active`,`showActiveCls`,`suffixIcon`,`format`,`validateFormat`,`onChange`,`onInput`,`helped`,`onHelp`,`onSubmit`,`onKeyDown`,`preserveInvalidOnBlur`,`invalid`,`clearIcon`],fu=Z.forwardRef(function(e,t){var n=e.active,r=e.showActiveCls,i=r===void 0||r,a=e.suffixIcon,o=e.format,s=e.validateFormat,c=e.onChange;e.onInput;var l=e.helped,u=e.onHelp,d=e.onSubmit,f=e.onKeyDown,p=e.preserveInvalidOnBlur,m=p!==void 0&&p,h=e.invalid,g=e.clearIcon,_=_r(e,du),v=e.value,y=e.onFocus,b=e.onBlur,x=e.onMouseUp,S=Z.useContext(xo),C=S.prefixCls,w=S.input,T=w===void 0?`input`:w,E=`${C}-input`,D=Z.useState(!1),O=J(D,2),k=O[0],A=O[1],j=Z.useState(v),M=J(j,2),N=M[0],P=M[1],F=Z.useState(``),I=J(F,2),L=I[0],ee=I[1],R=Z.useState(null),te=J(R,2),ne=te[0],re=te[1],ie=Z.useState(null),ae=J(ie,2),oe=ae[0],se=ae[1],z=N||``;Z.useEffect(function(){P(v)},[v]);var ce=Z.useRef(),V=Z.useRef();Z.useImperativeHandle(t,function(){return{nativeElement:ce.current,inputElement:V.current,focus:function(e){V.current.focus(e)},blur:function(){V.current.blur()}}});var le=Z.useMemo(function(){return new uu(o||``)},[o]),ue=Z.useMemo(function(){return l?[0,0]:le.getSelection(ne)},[le,ne,l]),de=J(ue,2),H=de[0],fe=de[1],pe=function(e){e&&e!==o&&e!==v&&u()},me=ut(function(e){s(e)&&c(e),P(e),pe(e)}),he=function(e){if(!o){var t=e.target.value;pe(t),P(t),c(t)}},U=function(e){var t=e.clipboardData.getData(`text`);s(t)&&me(t)},ge=Z.useRef(!1),_e=function(){ge.current=!0},ve=function(e){var t=e.target.selectionStart;re(le.getMaskCellIndex(t)),se({}),x?.(e),ge.current=!1},ye=function(e){A(!0),re(0),ee(``),y(e)},be=function(e){b(e)},xe=function(e){A(!1),be(e)};mc(n,function(){!n&&!m&&P(v)});var Se=function(e){e.key===`Enter`&&s(z)&&d(),f?.(e)},Ce=function(e){Se(e);var t=e.key,n=null,r=null,i=fe-H,a=o.slice(H,fe),s=function(e){re(function(t){var n=t+e;return n=Math.max(n,0),n=Math.min(n,le.size()-1)})},c=function(e){var t=function(e){return{YYYY:[0,9999,new Date().getFullYear()],MM:[1,12],DD:[1,31],HH:[0,23],mm:[0,59],ss:[0,59],SSS:[0,999]}[e]}(a),n=J(t,3),r=n[0],i=n[1],o=n[2],s=z.slice(H,fe),c=Number(s);if(isNaN(c))return String(o||(e>0?r:i));var l=c+e,u=i-r+1;return String(r+(u+l-r)%u)};switch(t){case`Backspace`:case`Delete`:n=``,r=a;break;case`ArrowLeft`:n=``,s(-1);break;case`ArrowRight`:n=``,s(1);break;case`ArrowUp`:n=``,r=c(1);break;case`ArrowDown`:n=``,r=c(-1);break;default:isNaN(Number(t))||(r=n=L+t)}n!==null&&(ee(n),n.length>=i&&(s(1),ee(``))),r!==null&&me((z.slice(0,H)+wo(r,i)+z.slice(fe)).slice(0,o.length)),se({})},we=Z.useRef();wt(function(){if(k&&o&&!ge.current){if(!le.match(z))me(o);else return V.current.setSelectionRange(H,fe),we.current=cn(function(){V.current.setSelectionRange(H,fe)}),function(){cn.cancel(we.current)}}},[le,o,k,z,ne,H,fe,oe,me]);var Te=o?{onFocus:ye,onBlur:xe,onKeyDown:Ce,onMouseDown:_e,onMouseUp:ve,onPaste:U}:{};return Z.createElement(`div`,{ref:ce,className:(0,vo.default)(E,X(X({},`${E}-active`,n&&i),`${E}-placeholder`,l))},Z.createElement(T,B({ref:V,"aria-invalid":h,autoComplete:`off`},_,{onKeyDown:Se,onBlur:be},Te,{value:z,onChange:he})),Z.createElement(ou,{type:`suffix`,icon:a}),g)}),pu=`id.clearIcon.suffixIcon.separator.activeIndex.activeHelp.allHelp.focused.onFocus.onBlur.onKeyDown.locale.generateConfig.placeholder.className.style.onClick.onClear.value.onChange.onSubmit.onInputChange.format.maskFormat.preserveInvalidOnBlur.onInvalid.disabled.invalid.inputReadOnly.direction.onOpenChange.onActiveOffset.placement.onMouseDown.required.aria-required.autoFocus`.split(`.`),mu=[`index`],hu=Z.forwardRef(function(e,t){var n=e.id,r=e.clearIcon,i=e.suffixIcon,a=e.separator,o=a===void 0?`~`:a,s=e.activeIndex;e.activeHelp,e.allHelp;var c=e.focused;e.onFocus,e.onBlur,e.onKeyDown,e.locale,e.generateConfig;var l=e.placeholder,u=e.className,d=e.style,f=e.onClick,p=e.onClear,m=e.value;e.onChange,e.onSubmit,e.onInputChange,e.format,e.maskFormat,e.preserveInvalidOnBlur,e.onInvalid;var h=e.disabled,g=e.invalid;e.inputReadOnly;var _=e.direction;e.onOpenChange;var v=e.onActiveOffset,y=e.placement,b=e.onMouseDown;e.required,e[`aria-required`];var x=e.autoFocus,S=_r(e,pu),C=_===`rtl`,w=Z.useContext(xo).prefixCls,T=Z.useMemo(function(){if(typeof n==`string`)return[n];var e=n||{};return[e.start,e.end]},[n]),E=Z.useRef(),D=Z.useRef(),O=Z.useRef(),k=function(e){return[D,O][e]?.current};Z.useImperativeHandle(t,function(){return{nativeElement:E.current,focus:function(e){if(tn(e)===`object`){var t,n=e||{},r=n.index,i=r===void 0?0:r,a=_r(n,mu);(t=k(i))==null||t.focus(a)}else{var o;(o=k(e??0))==null||o.focus()}},blur:function(){var e,t;(e=k(0))==null||e.blur(),(t=k(1))==null||t.blur()}}});var A=ru(S),j=Z.useMemo(function(){return Array.isArray(l)?l:[l,l]},[l]),M=tu(Y(Y({},e),{},{id:T,placeholder:j})),N=J(M,1)[0],P=yo(y,C),F=bo(P,C),I=P?.toLowerCase().endsWith(`right`),L=Z.useState({position:`absolute`,width:0}),ee=J(L,2),R=ee[0],te=ee[1],ne=ut(function(){var e=k(s);if(e){var t=e.nativeElement,n=t.offsetWidth,r=t.offsetLeft,i=t.offsetParent?.offsetWidth||0,a=I?i-n-r:r;te(function(e){return Y(Y({},e),{},X({width:n},F,a))}),v(a)}});Z.useEffect(function(){ne()},[s]);var re=r&&(m[0]&&!h[0]||m[1]&&!h[1]),ie=x&&!h[0],ae=x&&!ie&&!h[1];return Z.createElement(Sr,{onResize:ne},Z.createElement(`div`,B({},A,{className:(0,vo.default)(w,`${w}-range`,X(X(X(X({},`${w}-focused`,c),`${w}-disabled`,h.every(function(e){return e})),`${w}-invalid`,g.some(function(e){return e})),`${w}-rtl`,C),u),style:d,ref:E,onClick:f,onMouseDown:function(e){var t=e.target;t!==D.current.inputElement&&t!==O.current.inputElement&&e.preventDefault(),b?.(e)}}),Z.createElement(fu,B({ref:D},N(0),{autoFocus:ie,"date-range":`start`})),Z.createElement(`div`,{className:`${w}-range-separator`},o),Z.createElement(fu,B({ref:O},N(1),{autoFocus:ae,"date-range":`end`})),Z.createElement(`div`,{className:`${w}-active-bar`,style:R}),Z.createElement(ou,{type:`suffix`,icon:i}),re&&Z.createElement(su,{icon:r,onClear:p})))});function gu(e,t){var n=e??t;return Array.isArray(n)?n:[n,n]}function _u(e){return e===1?`end`:`start`}var vu=Z.forwardRef(function(e,t){var n=lc(e,function(){var t=e.disabled,n=e.allowEmpty;return{disabled:gu(t,!1),allowEmpty:gu(n,!1)}}),r=J(n,6),i=r[0],a=r[1],o=r[2],s=r[3],c=r[4],l=r[5],u=i.prefixCls,d=i.styles,f=i.classNames,p=i.placement,m=i.defaultValue,h=i.value,g=i.needConfirm,_=i.onKeyDown,v=i.disabled,y=i.allowEmpty,b=i.disabledDate,x=i.minDate,S=i.maxDate,C=i.defaultOpen,w=i.open,T=i.onOpenChange,E=i.locale,D=i.generateConfig,O=i.picker,k=i.showNow,A=i.showToday,j=i.showTime,M=i.mode,N=i.onPanelChange,P=i.onCalendarChange,F=i.onOk,I=i.defaultPickerValue,L=i.pickerValue,ee=i.onPickerValueChange,R=i.inputReadOnly,te=i.suffixIcon,ne=i.onFocus,re=i.onBlur,ie=i.presets,ae=i.ranges,oe=i.components,se=i.cellRender,ce=i.dateRender,V=i.monthCellRender,le=i.onClick,ue=fc(t),de=dc(w,C,v,T),H=J(de,2),fe=H[0],pe=H[1],me=function(e,t){(v.some(function(e){return!e})||!e)&&pe(e,t)},he=Tc(D,E,s,!0,!1,m,h,P,F),U=J(he,5),ge=U[0],_e=U[1],ve=U[2],ye=U[3],be=U[4],xe=ve(),Se=hc(v,y,fe),Ce=J(Se,7),we=Ce[0],Te=Ce[1],Ee=Ce[2],et=Ce[3],tt=Ce[4],nt=Ce[5],rt=Ce[6],W=function(e,t){Te(!0),ne?.(e,{range:_u(t??et)})},at=function(e,t){Te(!1),re?.(e,{range:_u(t??et)})},ot=Z.useMemo(function(){if(!j)return null;var e=j.disabledTime,t=e?function(t){return e(t,_u(et),{from:ns(xe,rt,et)})}:void 0;return Y(Y({},j),{},{disabledTime:t})},[j,et,xe,rt]),st=it([O,O],{value:M}),ct=J(st,2),lt=ct[0],dt=ct[1],ft=lt[et]||O,pt=ft===`date`&&ot?`datetime`:ft,mt=pt===O&&pt!==`time`,ht=el(O,ft,k,A,!0),gt=Ec(i,ge,_e,ve,ye,v,s,we,fe,l),_t=J(gt,2),vt=_t[0],yt=_t[1],bt=gc(xe,v,rt,D,E,b),xt=as(xe,l,y),St=J(xt,2),G=St[0],Ct=St[1],Tt=yc(D,E,xe,lt,fe,et,a,mt,I,L,ot?.defaultOpenValue,ee,x,S),Et=J(Tt,2),en=Et[0],tn=Et[1],nn=ut(function(e,t,n){var r=Eo(lt,et,t);if((r[0]!==lt[0]||r[1]!==lt[1])&&dt(r),N&&n!==!1){var i=gn(xe);e&&(i[et]=e),N(i,r)}}),rn=function(e,t){return Eo(xe,t,e)},an=function(e,t){var n=xe;e&&(n=rn(e,et));var r=nt(n);ye(n),vt(et,r===null),r===null?me(!1,{force:!0}):t||ue.current.focus({index:r})},on=function(e){if(!ue.current.nativeElement.contains(document.activeElement)){var t=v.findIndex(function(e){return!e});t>=0&&ue.current.focus({index:t})}me(!0),le?.(e)},sn=function(){yt(null),me(!1,{force:!0})},cn=Z.useState(null),ln=J(cn,2),un=ln[0],dn=ln[1],fn=Z.useState(null),pn=J(fn,2),mn=pn[0],hn=pn[1],_n=Z.useMemo(function(){return mn||xe},[xe,mn]);Z.useEffect(function(){fe||hn(null)},[fe]);var vn=Z.useState(0),yn=J(vn,2),K=yn[0],bn=yn[1],xn=pc(ie,ae),Sn=function(e){hn(e),dn(`preset`)},Cn=function(e){yt(e)&&me(!1,{force:!0})},wn=function(e){an(e)},Tn=function(e){hn(e?rn(e,et):null),dn(`cell`)},En=function(e){me(!0),W(e)},er=function(){Ee(`panel`)},tr=function(e){ye(Eo(xe,et,e)),!g&&!o&&a===pt&&an(e)},nr=function(){me(!1)},rr=is(se,ce,V,_u(et)),ir=xe[et]||null,ar=ut(function(e){return l(e,{activeIndex:et})}),or=Z.useMemo(function(){var e=z(i,!1);return di(i,[].concat(gn(Object.keys(e)),[`onChange`,`onCalendarChange`,`style`,`className`,`onPanelChange`,`disabledTime`]))},[i]),sr=Z.createElement(eu,B({},or,{showNow:ht,showTime:ot,range:!0,multiplePanel:mt,activeOffset:K,placement:p,disabledDate:bt,onFocus:En,onBlur:at,onPanelMouseDown:er,picker:O,mode:ft,internalMode:pt,onPanelChange:nn,format:c,value:ir,isInvalid:ar,onChange:null,onSelect:tr,pickerValue:en,defaultOpenValue:To(j?.defaultOpenValue)[et],onPickerValueChange:tn,hoverValue:_n,onHover:Tn,needConfirm:g,onSubmit:an,onOk:be,presets:xn,onPresetHover:Sn,onPresetSubmit:Cn,onNow:wn,cellRender:rr})),cr=function(e,t){ye(rn(e,t))},lr=function(){Ee(`input`)},ur=function(e,t){Ee(`input`),me(!0,{inherit:!0}),et!==t&&fe&&!g&&o&&an(null,!0),tt(t),W(e,t)},dr=function(e,t){me(!1),!g&&Ee()===`input`&&vt(et,nt(xe)===null),at(e,t)},fr=function(e,t){e.key===`Tab`&&an(null,!0),_?.(e,t)},pr=Z.useMemo(function(){return{prefixCls:u,locale:E,generateConfig:D,button:oe.button,input:oe.input}},[u,E,D,oe.button,oe.input]);return wt(function(){fe&&et!==void 0&&nn(null,O,!1)},[fe,et,O]),wt(function(){var e=Ee();!fe&&e===`input`&&(me(!1),an(null,!0)),!fe&&o&&!g&&e===`panel`&&(me(!0),an())},[fe]),Z.createElement(xo.Provider,{value:pr},Z.createElement(Co,B({},rs(i),{popupElement:sr,popupStyle:d.popup,popupClassName:f.popup,visible:fe,onClose:nr,range:!0}),Z.createElement(hu,B({},i,{ref:ue,suffixIcon:te,activeIndex:we||fe?et:null,activeHelp:!!mn,allHelp:!!mn&&un===`preset`,focused:we,onFocus:ur,onBlur:dr,onKeyDown:fr,onSubmit:an,value:_n,maskFormat:c,onChange:cr,onInputChange:lr,format:s,inputReadOnly:R,disabled:v,open:fe,onOpenChange:me,onClick:on,onClear:sn,invalid:G,onInvalid:Ct,onActiveOffset:bn}))))});function yu(e){var t=e.prefixCls,n=e.value,r=e.onRemove,i=e.removeIcon,a=i===void 0?`×`:i,o=e.formatDate,s=e.disabled,c=e.maxTagCount,l=e.placeholder,u=`${t}-selector`,d=`${t}-selection`,f=`${d}-overflow`;function p(e,t){return Z.createElement(`span`,{className:(0,vo.default)(`${d}-item`),title:typeof e==`string`?e:null},Z.createElement(`span`,{className:`${d}-item-content`},e),!s&&t&&Z.createElement(`span`,{onMouseDown:function(e){e.preventDefault()},onClick:t,className:`${d}-item-remove`},a))}return Z.createElement(`div`,{className:u},Z.createElement(Sn,{prefixCls:f,data:n,renderItem:function(e){return p(o(e),function(t){t&&t.stopPropagation(),r(e)})},renderRest:function(e){return p(`+ ${e.length} ...`)},itemKey:function(e){return o(e)},maxCount:c}),!n.length&&Z.createElement(`span`,{className:`${t}-selection-placeholder`},l))}var bu=`id.open.clearIcon.suffixIcon.activeHelp.allHelp.focused.onFocus.onBlur.onKeyDown.locale.generateConfig.placeholder.className.style.onClick.onClear.internalPicker.value.onChange.onSubmit.onInputChange.multiple.maxTagCount.format.maskFormat.preserveInvalidOnBlur.onInvalid.disabled.invalid.inputReadOnly.direction.onOpenChange.onMouseDown.required.aria-required.autoFocus.removeIcon`.split(`.`),xu=Z.forwardRef(function(e,t){e.id;var n=e.open,r=e.clearIcon,i=e.suffixIcon;e.activeHelp,e.allHelp;var a=e.focused;e.onFocus,e.onBlur,e.onKeyDown;var o=e.locale,s=e.generateConfig,c=e.placeholder,l=e.className,u=e.style,d=e.onClick,f=e.onClear,p=e.internalPicker,m=e.value,h=e.onChange,g=e.onSubmit;e.onInputChange;var _=e.multiple,v=e.maxTagCount;e.format,e.maskFormat,e.preserveInvalidOnBlur,e.onInvalid;var y=e.disabled,b=e.invalid;e.inputReadOnly;var x=e.direction;e.onOpenChange;var S=e.onMouseDown;e.required,e[`aria-required`];var C=e.autoFocus,w=e.removeIcon,T=_r(e,bu),E=x===`rtl`,D=Z.useContext(xo).prefixCls,O=Z.useRef(),k=Z.useRef();Z.useImperativeHandle(t,function(){return{nativeElement:O.current,focus:function(e){var t;(t=k.current)==null||t.focus(e)},blur:function(){var e;(e=k.current)==null||e.blur()}}});var A=ru(T),j=function(e){h([e])},M=function(e){h(m.filter(function(t){return t&&!ec(s,o,t,e,p)})),n||g()},N=tu(Y(Y({},e),{},{onChange:j}),function(e){return{value:e.valueTexts[0]||``,active:a}}),P=J(N,2),F=P[0],I=P[1],L=!!(r&&m.length&&!y),ee=_?Z.createElement(Z.Fragment,null,Z.createElement(yu,{prefixCls:D,value:m,onRemove:M,formatDate:I,maxTagCount:v,disabled:y,removeIcon:w,placeholder:c}),Z.createElement(`input`,{className:`${D}-multiple-input`,value:m.map(I).join(`,`),ref:k,readOnly:!0,autoFocus:C}),Z.createElement(ou,{type:`suffix`,icon:i}),L&&Z.createElement(su,{icon:r,onClear:f})):Z.createElement(fu,B({ref:k},F(),{autoFocus:C,suffixIcon:i,clearIcon:L&&Z.createElement(su,{icon:r,onClear:f}),showActiveCls:!1}));return Z.createElement(`div`,B({},A,{className:(0,vo.default)(D,X(X(X(X(X({},`${D}-multiple`,_),`${D}-focused`,a),`${D}-disabled`,y),`${D}-invalid`,b),`${D}-rtl`,E),l),style:u,ref:O,onClick:d,onMouseDown:function(e){e.target!==k.current?.inputElement&&e.preventDefault(),S?.(e)}}),ee)}),Su=Z.forwardRef(function(e,t){var n=lc(e),r=J(n,6),i=r[0],a=r[1],o=r[2],s=r[3],c=r[4],l=r[5],u=i,d=u.prefixCls,f=u.styles,p=u.classNames,m=u.order,h=u.defaultValue,g=u.value,_=u.needConfirm,v=u.onChange,y=u.onKeyDown,b=u.disabled,x=u.disabledDate,S=u.minDate,C=u.maxDate,w=u.defaultOpen,T=u.open,E=u.onOpenChange,D=u.locale,O=u.generateConfig,k=u.picker,A=u.showNow,j=u.showToday,M=u.showTime,N=u.mode,P=u.onPanelChange,F=u.onCalendarChange,I=u.onOk,L=u.multiple,ee=u.defaultPickerValue,R=u.pickerValue,te=u.onPickerValueChange,ne=u.inputReadOnly,re=u.suffixIcon,ie=u.removeIcon,ae=u.onFocus,oe=u.onBlur,se=u.presets,ce=u.components,V=u.cellRender,le=u.dateRender,ue=u.monthCellRender,de=u.onClick,H=fc(t);function fe(e){return e===null?null:L?e:e[0]}var pe=ol(O,D,a),me=dc(T,w,[b],E),he=J(me,2),U=he[0],ge=he[1],_e=Tc(O,D,s,!1,m,h,g,function(e,t,n){if(F){var r=Y({},n);delete r.range,F(fe(e),fe(t),r)}},function(e){I?.(fe(e))}),ve=J(_e,5),ye=ve[0],be=ve[1],xe=ve[2],Se=ve[3],Ce=ve[4],we=xe(),Te=hc([b]),Ee=J(Te,4),et=Ee[0],tt=Ee[1],nt=Ee[2],rt=Ee[3],W=function(e){tt(!0),ae?.(e,{})},at=function(e){tt(!1),oe?.(e,{})},ot=it(k,{value:N}),st=J(ot,2),ct=st[0],lt=st[1],dt=ct===`date`&&M?`datetime`:ct,ft=el(k,ct,A,j),pt=v&&function(e,t){v(fe(e),fe(t))},mt=Ec(Y(Y({},i),{},{onChange:pt}),ye,be,xe,Se,[],s,et,U,l),ht=J(mt,2)[1],gt=as(we,l),_t=J(gt,2),vt=_t[0],yt=_t[1],bt=Z.useMemo(function(){return vt.some(function(e){return e})},[vt]),xt=yc(O,D,we,[ct],U,rt,a,!1,ee,R,To(M?.defaultOpenValue),function(e,t){if(te){var n=Y(Y({},t),{},{mode:t.mode[0]});delete n.range,te(e[0],n)}},S,C),St=J(xt,2),G=St[0],Ct=St[1],Tt=ut(function(e,t,n){lt(t),P&&n!==!1&&P(e||we[we.length-1],t)}),Et=function(){ht(xe()),ge(!1,{force:!0})},en=function(e){!b&&!H.current.nativeElement.contains(document.activeElement)&&H.current.focus(),ge(!0),de?.(e)},tn=function(){ht(null),ge(!1,{force:!0})},nn=Z.useState(null),rn=J(nn,2),an=rn[0],on=rn[1],sn=Z.useState(null),cn=J(sn,2),ln=cn[0],un=cn[1],dn=Z.useMemo(function(){var e=[ln].concat(gn(we)).filter(function(e){return e});return L?e:e.slice(0,1)},[we,ln,L]),fn=Z.useMemo(function(){return!L&&ln?[ln]:we.filter(function(e){return e})},[we,ln,L]);Z.useEffect(function(){U||un(null)},[U]);var pn=pc(se),mn=function(e){un(e),on(`preset`)},hn=function(e){ht(L?pe(xe(),e):[e])&&!L&&ge(!1,{force:!0})},_n=function(e){hn(e)},vn=function(e){un(e),on(`cell`)},yn=function(e){ge(!0),W(e)},K=function(e){nt(`panel`),Se(L?pe(xe(),e):[e]),!_&&!o&&a===dt&&Et()},bn=function(){ge(!1)},xn=is(V,le,ue),Sn=Z.useMemo(function(){var e=z(i,!1),t=di(i,[].concat(gn(Object.keys(e)),[`onChange`,`onCalendarChange`,`style`,`className`,`onPanelChange`]));return Y(Y({},t),{},{multiple:i.multiple})},[i]),Cn=Z.createElement(eu,B({},Sn,{showNow:ft,showTime:M,disabledDate:x,onFocus:yn,onBlur:at,picker:k,mode:ct,internalMode:dt,onPanelChange:Tt,format:c,value:we,isInvalid:l,onChange:null,onSelect:K,pickerValue:G,defaultOpenValue:M?.defaultOpenValue,onPickerValueChange:Ct,hoverValue:dn,onHover:vn,needConfirm:_,onSubmit:Et,onOk:Ce,presets:pn,onPresetHover:mn,onPresetSubmit:hn,onNow:_n,cellRender:xn})),wn=function(e){Se(e)},Tn=function(){nt(`input`)},En=function(e){nt(`input`),ge(!0,{inherit:!0}),W(e)},er=function(e){ge(!1),at(e)},tr=function(e,t){e.key===`Tab`&&Et(),y?.(e,t)},nr=Z.useMemo(function(){return{prefixCls:d,locale:D,generateConfig:O,button:ce.button,input:ce.input}},[d,D,O,ce.button,ce.input]);return wt(function(){U&&rt!==void 0&&Tt(null,k,!1)},[U,rt,k]),wt(function(){var e=nt();!U&&e===`input`&&(ge(!1),Et()),!U&&o&&!_&&e===`panel`&&(ge(!0),Et())},[U]),Z.createElement(xo.Provider,{value:nr},Z.createElement(Co,B({},rs(i),{popupElement:Cn,popupStyle:f.popup,popupClassName:p.popup,visible:U,onClose:bn}),Z.createElement(xu,B({},i,{ref:H,suffixIcon:re,removeIcon:ie,activeHelp:!!ln,allHelp:!!ln&&an===`preset`,focused:et,onFocus:En,onBlur:er,onKeyDown:tr,onSubmit:Et,value:fn,maskFormat:c,onChange:wn,onInputChange:Tn,internalPicker:a,format:s,inputReadOnly:ne,disabled:b,open:U,onOpenChange:ge,onClick:en,onClear:tn,invalid:bt,onInvalid:function(e){yt(e,0)}}))))}),Cu=(e,t)=>{let{componentCls:n,controlHeight:r}=e,i=t?`${n}-${t}`:``,a=ln(e);return[{[`${n}-multiple${i}`]:{paddingBlock:a.containerPadding,paddingInlineStart:a.basePadding,minHeight:r,[`${n}-selection-item`]:{height:a.itemHeight,lineHeight:q(a.itemLineHeight)}}}]},wu=e=>{let{componentCls:t,calc:n,lineWidth:r}=e,i=k(e,{fontHeight:e.fontSize,selectHeight:e.controlHeightSM,multipleSelectItemHeight:e.multipleItemHeightSM,borderRadius:e.borderRadiusSM,borderRadiusSM:e.borderRadiusXS,controlHeight:e.controlHeightSM}),a=k(e,{fontHeight:n(e.multipleItemHeightLG).sub(n(r).mul(2).equal()).equal(),fontSize:e.fontSizeLG,selectHeight:e.controlHeightLG,multipleSelectItemHeight:e.multipleItemHeightLG,borderRadius:e.borderRadiusLG,borderRadiusSM:e.borderRadius,controlHeight:e.controlHeightLG});return[Cu(i,`small`),Cu(e),Cu(a,`large`),{[`${t}${t}-multiple`]:Object.assign(Object.assign({width:`100%`,cursor:`text`,[`${t}-selector`]:{flex:`auto`,padding:0,position:`relative`,"&:after":{margin:0},[`${t}-selection-placeholder`]:{position:`absolute`,top:`50%`,insetInlineStart:e.inputPaddingHorizontalBase,insetInlineEnd:0,transform:`translateY(-50%)`,transition:`all ${e.motionDurationSlow}`,overflow:`hidden`,whiteSpace:`nowrap`,textOverflow:`ellipsis`,flex:1,color:e.colorTextPlaceholder,pointerEvents:`none`}}},ia(e)),{[`${t}-multiple-input`]:{width:0,height:0,border:0,visibility:`hidden`,position:`absolute`,zIndex:-1}})}]},Tu=e=>{let{pickerCellCls:t,pickerCellInnerCls:n,cellHeight:r,borderRadiusSM:i,motionDurationMid:a,cellHoverBg:o,lineWidth:s,lineType:c,colorPrimary:l,cellActiveWithRangeBg:u,colorTextLightSolid:d,colorTextDisabled:f,cellBgDisabled:p,colorFillSecondary:m}=e;return{"&::before":{position:`absolute`,top:`50%`,insetInlineStart:0,insetInlineEnd:0,zIndex:1,height:r,transform:`translateY(-50%)`,content:`""`},[n]:{position:`relative`,zIndex:2,display:`inline-block`,minWidth:r,height:r,lineHeight:q(r),borderRadius:i,transition:`background ${a}`},[`&:hover:not(${t}-in-view),
    &:hover:not(${t}-selected):not(${t}-range-start):not(${t}-range-end)`]:{[n]:{background:o}},[`&-in-view${t}-today ${n}`]:{"&::before":{position:`absolute`,top:0,insetInlineEnd:0,bottom:0,insetInlineStart:0,zIndex:1,border:`${q(s)} ${c} ${l}`,borderRadius:i,content:`""`}},[`&-in-view${t}-in-range,
      &-in-view${t}-range-start,
      &-in-view${t}-range-end`]:{position:`relative`,[`&:not(${t}-disabled):before`]:{background:u}},[`&-in-view${t}-selected,
      &-in-view${t}-range-start,
      &-in-view${t}-range-end`]:{[`&:not(${t}-disabled) ${n}`]:{color:d,background:l},[`&${t}-disabled ${n}`]:{background:m}},[`&-in-view${t}-range-start:not(${t}-disabled):before`]:{insetInlineStart:`50%`},[`&-in-view${t}-range-end:not(${t}-disabled):before`]:{insetInlineEnd:`50%`},[`&-in-view${t}-range-start:not(${t}-range-end) ${n}`]:{borderStartStartRadius:i,borderEndStartRadius:i,borderStartEndRadius:0,borderEndEndRadius:0},[`&-in-view${t}-range-end:not(${t}-range-start) ${n}`]:{borderStartStartRadius:0,borderEndStartRadius:0,borderStartEndRadius:i,borderEndEndRadius:i},"&-disabled":{color:f,pointerEvents:`none`,[n]:{background:`transparent`},"&::before":{background:p}},[`&-disabled${t}-today ${n}::before`]:{borderColor:f}}},Eu=e=>{let{componentCls:t,pickerCellCls:n,pickerCellInnerCls:r,pickerYearMonthCellWidth:i,pickerControlIconSize:a,cellWidth:o,paddingSM:s,paddingXS:c,paddingXXS:l,colorBgContainer:u,lineWidth:d,lineType:f,borderRadiusLG:p,colorPrimary:m,colorTextHeading:h,colorSplit:g,pickerControlIconBorderWidth:_,colorIcon:v,textHeight:y,motionDurationMid:b,colorIconHover:x,fontWeightStrong:S,cellHeight:C,pickerCellPaddingVertical:w,colorTextDisabled:T,colorText:E,fontSize:D,motionDurationSlow:O,withoutTimeCellHeight:k,pickerQuarterPanelContentHeight:A,borderRadiusSM:j,colorTextLightSolid:M,cellHoverBg:N,timeColumnHeight:P,timeColumnWidth:F,timeCellHeight:I,controlItemBgActive:L,marginXXS:ee,pickerDatePanelPaddingHorizontal:R,pickerControlIconMargin:te}=e,ne=e.calc(o).mul(7).add(e.calc(R).mul(2)).equal();return{[t]:{"&-panel":{display:`inline-flex`,flexDirection:`column`,textAlign:`center`,background:u,borderRadius:p,outline:`none`,"&-focused":{borderColor:m},"&-rtl":{[`${t}-prev-icon,
              ${t}-super-prev-icon`]:{transform:`rotate(45deg)`},[`${t}-next-icon,
              ${t}-super-next-icon`]:{transform:`rotate(-135deg)`},[`${t}-time-panel`]:{[`${t}-content`]:{direction:`ltr`,"> *":{direction:`rtl`}}}}},"&-decade-panel,\n        &-year-panel,\n        &-quarter-panel,\n        &-month-panel,\n        &-week-panel,\n        &-date-panel,\n        &-time-panel":{display:`flex`,flexDirection:`column`,width:ne},"&-header":{display:`flex`,padding:`0 ${q(c)}`,color:h,borderBottom:`${q(d)} ${f} ${g}`,"> *":{flex:`none`},button:{padding:0,color:v,lineHeight:q(y),background:`transparent`,border:0,cursor:`pointer`,transition:`color ${b}`,fontSize:`inherit`,display:`inline-flex`,alignItems:`center`,justifyContent:`center`},"> button":{minWidth:`1.6em`,fontSize:D,"&:hover":{color:x},"&:disabled":{opacity:.25,pointerEvents:`none`}},"&-view":{flex:`auto`,fontWeight:S,lineHeight:q(y),"> button":{color:`inherit`,fontWeight:`inherit`,"&:not(:first-child)":{marginInlineStart:c},"&:hover":{color:m}}}},"&-prev-icon,\n        &-next-icon,\n        &-super-prev-icon,\n        &-super-next-icon":{position:`relative`,width:a,height:a,"&::before":{position:`absolute`,top:0,insetInlineStart:0,width:a,height:a,border:`0 solid currentcolor`,borderBlockWidth:`${q(_)} 0`,borderInlineWidth:`${q(_)} 0`,content:`""`}},"&-super-prev-icon,\n        &-super-next-icon":{"&::after":{position:`absolute`,top:te,insetInlineStart:te,display:`inline-block`,width:a,height:a,border:`0 solid currentcolor`,borderBlockWidth:`${q(_)} 0`,borderInlineWidth:`${q(_)} 0`,content:`""`}},"&-prev-icon, &-super-prev-icon":{transform:`rotate(-45deg)`},"&-next-icon, &-super-next-icon":{transform:`rotate(135deg)`},"&-content":{width:`100%`,tableLayout:`fixed`,borderCollapse:`collapse`,"th, td":{position:`relative`,minWidth:C,fontWeight:`normal`},th:{height:e.calc(C).add(e.calc(w).mul(2)).equal(),color:E,verticalAlign:`middle`}},"&-cell":Object.assign({padding:`${q(w)} 0`,color:T,cursor:`pointer`,"&-in-view":{color:E}},Tu(e)),"&-decade-panel,\n        &-year-panel,\n        &-quarter-panel,\n        &-month-panel":{[`${t}-content`]:{height:e.calc(k).mul(4).equal()},[r]:{padding:`0 ${q(c)}`}},"&-quarter-panel":{[`${t}-content`]:{height:A}},"&-decade-panel":{[r]:{padding:`0 ${q(e.calc(c).div(2).equal())}`},[`${t}-cell::before`]:{display:`none`}},"&-year-panel,\n        &-quarter-panel,\n        &-month-panel":{[`${t}-body`]:{padding:`0 ${q(c)}`},[r]:{width:i}},"&-date-panel":{[`${t}-body`]:{padding:`${q(c)} ${q(R)}`},[`${t}-content th`]:{boxSizing:`border-box`,padding:0}},"&-week-panel":{[`${t}-cell`]:{[`&:hover ${r},
            &-selected ${r},
            ${r}`]:{background:`transparent !important`}},"&-row":{td:{"&:before":{transition:`background ${b}`},"&:first-child:before":{borderStartStartRadius:j,borderEndStartRadius:j},"&:last-child:before":{borderStartEndRadius:j,borderEndEndRadius:j}},"&:hover td":{"&:before":{background:N}},"&-range-start td, &-range-end td, &-selected td, &-hover td":{[`&${n}`]:{"&:before":{background:m},[`&${t}-cell-week`]:{color:new Ei(M).setAlpha(.5).toHexString()},[r]:{color:M}}},"&-range-hover td:before":{background:L}}},"&-week-panel, &-date-panel-show-week":{[`${t}-body`]:{padding:`${q(c)} ${q(s)}`},[`${t}-content th`]:{width:`auto`}},"&-datetime-panel":{display:`flex`,[`${t}-time-panel`]:{borderInlineStart:`${q(d)} ${f} ${g}`},[`${t}-date-panel,
          ${t}-time-panel`]:{transition:`opacity ${O}`},"&-active":{[`${t}-date-panel,
            ${t}-time-panel`]:{opacity:.3,"&-active":{opacity:1}}}},"&-time-panel":{width:`auto`,minWidth:`auto`,[`${t}-content`]:{display:`flex`,flex:`auto`,height:P},"&-column":{flex:`1 0 auto`,width:F,margin:`${q(l)} 0`,padding:0,overflowY:`hidden`,textAlign:`start`,listStyle:`none`,transition:`background ${b}`,overflowX:`hidden`,"&::-webkit-scrollbar":{width:8,backgroundColor:`transparent`},"&::-webkit-scrollbar-thumb":{backgroundColor:e.colorTextTertiary,borderRadius:e.borderRadiusSM},"&":{scrollbarWidth:`thin`,scrollbarColor:`${e.colorTextTertiary} transparent`},"&::after":{display:`block`,height:e.calc(`100%`).sub(I).equal(),content:`""`},"&:not(:first-child)":{borderInlineStart:`${q(d)} ${f} ${g}`},"&-active":{background:new Ei(L).setAlpha(.2).toHexString()},"&:hover":{overflowY:`auto`},"> li":{margin:0,padding:0,[`&${t}-time-panel-cell`]:{marginInline:ee,[`${t}-time-panel-cell-inner`]:{display:`block`,width:e.calc(F).sub(e.calc(ee).mul(2)).equal(),height:I,margin:0,paddingBlock:0,paddingInlineEnd:0,paddingInlineStart:e.calc(F).sub(I).div(2).equal(),color:E,lineHeight:q(I),borderRadius:j,cursor:`pointer`,transition:`background ${b}`,"&:hover":{background:N}},"&-selected":{[`${t}-time-panel-cell-inner`]:{background:L}},"&-disabled":{[`${t}-time-panel-cell-inner`]:{color:T,background:`transparent`,cursor:`not-allowed`}}}}}}}}},ed=e=>{let{componentCls:t,textHeight:n,lineWidth:r,paddingSM:i,antCls:a,colorPrimary:o,cellActiveWithRangeBg:s,colorPrimaryBorder:c,lineType:l,colorSplit:u}=e;return{[`${t}-dropdown`]:{[`${t}-footer`]:{borderTop:`${q(r)} ${l} ${u}`,"&-extra":{padding:`0 ${q(i)}`,lineHeight:q(e.calc(n).sub(e.calc(r).mul(2)).equal()),textAlign:`start`,"&:not(:last-child)":{borderBottom:`${q(r)} ${l} ${u}`}}},[`${t}-panels + ${t}-footer ${t}-ranges`]:{justifyContent:`space-between`},[`${t}-ranges`]:{marginBlock:0,paddingInline:q(i),overflow:`hidden`,textAlign:`start`,listStyle:`none`,display:`flex`,justifyContent:`center`,alignItems:`center`,"> li":{lineHeight:q(e.calc(n).sub(e.calc(r).mul(2)).equal()),display:`inline-block`},[`${t}-now-btn-disabled`]:{pointerEvents:`none`,color:e.colorTextDisabled},[`${t}-preset > ${a}-tag-blue`]:{color:o,background:s,borderColor:c,cursor:`pointer`},[`${t}-ok`]:{paddingBlock:e.calc(r).mul(2).equal(),marginInlineStart:`auto`}}}}},td=e=>{let{componentCls:t,controlHeightLG:n,paddingXXS:r,padding:i}=e;return{pickerCellCls:`${t}-cell`,pickerCellInnerCls:`${t}-cell-inner`,pickerYearMonthCellWidth:e.calc(n).mul(1.5).equal(),pickerQuarterPanelContentHeight:e.calc(n).mul(1.4).equal(),pickerCellPaddingVertical:e.calc(r).add(e.calc(r).div(2)).equal(),pickerCellBorderGap:2,pickerControlIconSize:7,pickerControlIconMargin:4,pickerControlIconBorderWidth:1.5,pickerDatePanelPaddingHorizontal:e.calc(i).add(e.calc(r).div(2)).equal()}},nd=e=>{let{colorBgContainerDisabled:t,controlHeight:n,controlHeightSM:r,controlHeightLG:i,paddingXXS:a,lineWidth:o}=e,s=a*2,c=o*2,l=Math.min(n-s,n-c),u=Math.min(r-s,r-c),d=Math.min(i-s,i-c);return{INTERNAL_FIXED_ITEM_MARGIN:Math.floor(a/2),cellHoverBg:e.controlItemBgHover,cellActiveWithRangeBg:e.controlItemBgActive,cellHoverWithRangeBg:new Ei(e.colorPrimary).lighten(35).toHexString(),cellRangeBorderColor:new Ei(e.colorPrimary).lighten(20).toHexString(),cellBgDisabled:t,timeColumnWidth:i*1.4,timeColumnHeight:224,timeCellHeight:28,cellWidth:r*1.5,cellHeight:r,textHeight:i,withoutTimeCellHeight:i*1.65,multipleItemBg:e.colorFillSecondary,multipleItemBorderColor:`transparent`,multipleItemHeight:l,multipleItemHeightSM:u,multipleItemHeightLG:d,multipleSelectorBgDisabled:t,multipleItemColorDisabled:e.colorTextDisabled,multipleItemBorderColorDisabled:`transparent`}},rd=e=>Object.assign(Object.assign(Object.assign(Object.assign({},ea(e)),nd(e)),Tt(e)),{presetsWidth:120,presetsMaxWidth:200,zIndexPopup:e.zIndexPopupBase+50}),id=e=>{let{componentCls:t}=e;return{[t]:[Object.assign(Object.assign(Object.assign({},pn(e)),a(e)),U(e)),{"&-outlined":{[`&${t}-multiple ${t}-selection-item`]:{background:e.multipleItemBg,border:`${q(e.lineWidth)} ${e.lineType} ${e.multipleItemBorderColor}`}},"&-filled":{[`&${t}-multiple ${t}-selection-item`]:{background:e.colorBgContainer,border:`${q(e.lineWidth)} ${e.lineType} ${e.colorSplit}`}},"&-borderless":{[`&${t}-multiple ${t}-selection-item`]:{background:e.multipleItemBg,border:`${q(e.lineWidth)} ${e.lineType} ${e.multipleItemBorderColor}`}}}]}},ad=(e,t,n,r)=>{let i=e.calc(n).add(2).equal(),a=e.max(e.calc(t).sub(i).div(2).equal(),0),o=e.max(e.calc(t).sub(i).sub(a).equal(),0);return{padding:`${q(a)} ${q(r)} ${q(o)}`}},od=e=>{let{componentCls:t,colorError:n,colorWarning:r}=e;return{[`${t}:not(${t}-disabled):not([disabled])`]:{[`&${t}-status-error`]:{[`${t}-active-bar`]:{background:n}},[`&${t}-status-warning`]:{[`${t}-active-bar`]:{background:r}}}}},sd=e=>{let{componentCls:t,antCls:n,controlHeight:r,paddingInline:i,lineWidth:a,lineType:o,colorBorder:s,borderRadius:c,motionDurationMid:l,colorTextDisabled:u,colorTextPlaceholder:d,controlHeightLG:p,fontSizeLG:m,controlHeightSM:h,paddingInlineSM:g,paddingXS:_,marginXS:v,colorTextDescription:y,lineWidthBold:b,colorPrimary:x,motionDurationSlow:S,zIndexPopup:C,paddingXXS:w,sizePopupArrow:T,colorBgElevated:E,borderRadiusLG:D,boxShadowSecondary:O,borderRadiusSM:k,colorSplit:A,cellHoverBg:j,presetsWidth:M,presetsMaxWidth:N,boxShadowPopoverArrow:P,fontHeight:F,fontHeightLG:I,lineHeightLG:L}=e;return[{[t]:Object.assign(Object.assign(Object.assign({},ve(e)),ad(e,r,F,i)),{position:`relative`,display:`inline-flex`,alignItems:`center`,lineHeight:1,borderRadius:c,transition:`border ${l}, box-shadow ${l}, background ${l}`,[`${t}-input`]:{position:`relative`,display:`inline-flex`,alignItems:`center`,width:`100%`,"> input":Object.assign(Object.assign({position:`relative`,display:`inline-block`,width:`100%`,color:`inherit`,fontSize:e.fontSize,lineHeight:e.lineHeight,transition:`all ${l}`},yt(d)),{flex:`auto`,minWidth:1,height:`auto`,padding:0,background:`transparent`,border:0,fontFamily:`inherit`,"&:focus":{boxShadow:`none`,outline:0},"&[disabled]":{background:`transparent`,color:u,cursor:`not-allowed`}}),"&-placeholder":{"> input":{color:d}}},"&-large":Object.assign(Object.assign({},ad(e,p,I,i)),{[`${t}-input > input`]:{fontSize:m,lineHeight:L}}),"&-small":Object.assign({},ad(e,h,F,g)),[`${t}-suffix`]:{display:`flex`,flex:`none`,alignSelf:`center`,marginInlineStart:e.calc(_).div(2).equal(),color:u,lineHeight:1,pointerEvents:`none`,transition:`opacity ${l}, color ${l}`,"> *":{verticalAlign:`top`,"&:not(:last-child)":{marginInlineEnd:v}}},[`${t}-clear`]:{position:`absolute`,top:`50%`,insetInlineEnd:0,color:u,lineHeight:1,transform:`translateY(-50%)`,cursor:`pointer`,opacity:0,transition:`opacity ${l}, color ${l}`,"> *":{verticalAlign:`top`},"&:hover":{color:y}},"&:hover":{[`${t}-clear`]:{opacity:1},[`${t}-suffix:not(:last-child)`]:{opacity:0}},[`${t}-separator`]:{position:`relative`,display:`inline-block`,width:`1em`,height:m,color:u,fontSize:m,verticalAlign:`top`,cursor:`default`,[`${t}-focused &`]:{color:y},[`${t}-range-separator &`]:{[`${t}-disabled &`]:{cursor:`not-allowed`}}},"&-range":{position:`relative`,display:`inline-flex`,[`${t}-active-bar`]:{bottom:e.calc(a).mul(-1).equal(),height:b,background:x,opacity:0,transition:`all ${S} ease-out`,pointerEvents:`none`},[`&${t}-focused`]:{[`${t}-active-bar`]:{opacity:1}},[`${t}-range-separator`]:{alignItems:`center`,padding:`0 ${q(_)}`,lineHeight:1}},"&-range, &-multiple":{[`${t}-clear`]:{insetInlineEnd:i},[`&${t}-small`]:{[`${t}-clear`]:{insetInlineEnd:g}}},"&-dropdown":Object.assign(Object.assign(Object.assign({},ve(e)),Eu(e)),{pointerEvents:`none`,position:`absolute`,top:-9999,left:{_skip_check_:!0,value:-9999},zIndex:C,[`&${t}-dropdown-hidden`]:{display:`none`},"&-rtl":{direction:`rtl`},[`&${t}-dropdown-placement-bottomLeft,
            &${t}-dropdown-placement-bottomRight`]:{[`${t}-range-arrow`]:{top:0,display:`block`,transform:`translateY(-100%)`}},[`&${t}-dropdown-placement-topLeft,
            &${t}-dropdown-placement-topRight`]:{[`${t}-range-arrow`]:{bottom:0,display:`block`,transform:`translateY(100%) rotate(180deg)`}},[`&${n}-slide-up-enter${n}-slide-up-enter-active${t}-dropdown-placement-topLeft,
          &${n}-slide-up-enter${n}-slide-up-enter-active${t}-dropdown-placement-topRight,
          &${n}-slide-up-appear${n}-slide-up-appear-active${t}-dropdown-placement-topLeft,
          &${n}-slide-up-appear${n}-slide-up-appear-active${t}-dropdown-placement-topRight`]:{animationName:ba},[`&${n}-slide-up-enter${n}-slide-up-enter-active${t}-dropdown-placement-bottomLeft,
          &${n}-slide-up-enter${n}-slide-up-enter-active${t}-dropdown-placement-bottomRight,
          &${n}-slide-up-appear${n}-slide-up-appear-active${t}-dropdown-placement-bottomLeft,
          &${n}-slide-up-appear${n}-slide-up-appear-active${t}-dropdown-placement-bottomRight`]:{animationName:_a},[`&${n}-slide-up-leave ${t}-panel-container`]:{pointerEvents:`none`},[`&${n}-slide-up-leave${n}-slide-up-leave-active${t}-dropdown-placement-topLeft,
          &${n}-slide-up-leave${n}-slide-up-leave-active${t}-dropdown-placement-topRight`]:{animationName:nn},[`&${n}-slide-up-leave${n}-slide-up-leave-active${t}-dropdown-placement-bottomLeft,
          &${n}-slide-up-leave${n}-slide-up-leave-active${t}-dropdown-placement-bottomRight`]:{animationName:Se},[`${t}-panel > ${t}-time-panel`]:{paddingTop:w},[`${t}-range-wrapper`]:{display:`flex`,position:`relative`},[`${t}-range-arrow`]:Object.assign(Object.assign({position:`absolute`,zIndex:1,display:`none`,paddingInline:e.calc(i).mul(1.5).equal(),boxSizing:`content-box`,transition:`all ${S} ease-out`},ir(e,E,P)),{"&:before":{insetInlineStart:e.calc(i).mul(1.5).equal()}}),[`${t}-panel-container`]:{overflow:`hidden`,verticalAlign:`top`,background:E,borderRadius:D,boxShadow:O,transition:`margin ${S}`,display:`inline-block`,pointerEvents:`auto`,[`${t}-panel-layout`]:{display:`flex`,flexWrap:`nowrap`,alignItems:`stretch`},[`${t}-presets`]:{display:`flex`,flexDirection:`column`,minWidth:M,maxWidth:N,ul:{height:0,flex:`auto`,listStyle:`none`,overflow:`auto`,margin:0,padding:_,borderInlineEnd:`${q(a)} ${o} ${A}`,li:Object.assign(Object.assign({},Ca),{borderRadius:k,paddingInline:_,paddingBlock:e.calc(h).sub(F).div(2).equal(),cursor:`pointer`,transition:`all ${S}`,"+ li":{marginTop:v},"&:hover":{background:j}})}},[`${t}-panels`]:{display:`inline-flex`,flexWrap:`nowrap`,"&:last-child":{[`${t}-panel`]:{borderWidth:0}}},[`${t}-panel`]:{verticalAlign:`top`,background:`transparent`,borderRadius:0,borderWidth:0,[`${t}-content, table`]:{textAlign:`center`},"&-focused":{borderColor:s}}}}),"&-dropdown-range":{padding:`${q(e.calc(T).mul(2).div(3).equal())} 0`,"&-hidden":{display:`none`}},"&-rtl":{direction:`rtl`,[`${t}-separator`]:{transform:`rotate(180deg)`},[`${t}-footer`]:{"&-extra":{direction:`rtl`}}}})},ca(e,`slide-up`),ca(e,`slide-down`),f(e,`move-up`),f(e,`move-down`)]},cd=te(`DatePicker`,e=>{let t=k(ni(e),td(e),{inputPaddingHorizontalBase:e.calc(e.paddingSM).sub(1).equal(),multipleSelectItemHeight:e.multipleItemHeight,selectHeight:e.controlHeight});return[ed(t),sd(t),id(t),od(t),wu(t),_(e,{focusElCls:`${e.componentCls}-focused`})]},rd),ld={icon:{tag:`svg`,attrs:{viewBox:`64 64 896 896`,focusable:`false`},children:[{tag:`path`,attrs:{d:`M880 184H712v-64c0-4.4-3.6-8-8-8h-56c-4.4 0-8 3.6-8 8v64H384v-64c0-4.4-3.6-8-8-8h-56c-4.4 0-8 3.6-8 8v64H144c-17.7 0-32 14.3-32 32v664c0 17.7 14.3 32 32 32h736c17.7 0 32-14.3 32-32V216c0-17.7-14.3-32-32-32zm-40 656H184V460h656v380zM184 392V256h128v48c0 4.4 3.6 8 8 8h56c4.4 0 8-3.6 8-8v-48h256v48c0 4.4 3.6 8 8 8h56c4.4 0 8-3.6 8-8v-48h128v136H184z`}}]},name:`calendar`,theme:`outlined`},ud=Z.forwardRef(function(e,t){return Z.createElement(H,B({},e,{ref:t,icon:ld}))}),dd={icon:{tag:`svg`,attrs:{viewBox:`64 64 896 896`,focusable:`false`},children:[{tag:`path`,attrs:{d:`M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372 372 166.6 372 372-166.6 372-372 372z`}},{tag:`path`,attrs:{d:`M686.7 638.6L544.1 535.5V288c0-4.4-3.6-8-8-8H488c-4.4 0-8 3.6-8 8v275.4c0 2.6 1.2 5 3.3 6.5l165.4 120.6c3.6 2.6 8.6 1.8 11.2-1.7l28.6-39c2.6-3.7 1.8-8.7-1.8-11.2z`}}]},name:`clock-circle`,theme:`outlined`},fd=Z.forwardRef(function(e,t){return Z.createElement(H,B({},e,{ref:t,icon:dd}))}),pd={icon:{tag:`svg`,attrs:{viewBox:`0 0 1024 1024`,focusable:`false`},children:[{tag:`path`,attrs:{d:`M873.1 596.2l-164-208A32 32 0 00684 376h-64.8c-6.7 0-10.4 7.7-6.3 13l144.3 183H152c-4.4 0-8 3.6-8 8v60c0 4.4 3.6 8 8 8h695.9c26.8 0 41.7-30.8 25.2-51.8z`}}]},name:`swap-right`,theme:`outlined`},md=Z.forwardRef(function(e,t){return Z.createElement(H,B({},e,{ref:t,icon:pd}))});function hd(e,t,n){return n===void 0?t===`year`&&e.lang.yearPlaceholder?e.lang.yearPlaceholder:t===`quarter`&&e.lang.quarterPlaceholder?e.lang.quarterPlaceholder:t===`month`&&e.lang.monthPlaceholder?e.lang.monthPlaceholder:t===`week`&&e.lang.weekPlaceholder?e.lang.weekPlaceholder:t===`time`&&e.timePickerLocale.placeholder?e.timePickerLocale.placeholder:e.lang.placeholder:n}function gd(e,t,n){return n===void 0?t===`year`&&e.lang.yearPlaceholder?e.lang.rangeYearPlaceholder:t===`quarter`&&e.lang.quarterPlaceholder?e.lang.rangeQuarterPlaceholder:t===`month`&&e.lang.monthPlaceholder?e.lang.rangeMonthPlaceholder:t===`week`&&e.lang.weekPlaceholder?e.lang.rangeWeekPlaceholder:t===`time`&&e.timePickerLocale.placeholder?e.timePickerLocale.rangePlaceholder:e.lang.rangePlaceholder:n}function _d(e,t){let n={adjustX:1,adjustY:1};switch(t){case`bottomLeft`:return{points:[`tl`,`bl`],offset:[0,4],overflow:n};case`bottomRight`:return{points:[`tr`,`br`],offset:[0,4],overflow:n};case`topLeft`:return{points:[`bl`,`tl`],offset:[0,-4],overflow:n};case`topRight`:return{points:[`br`,`tr`],offset:[0,-4],overflow:n};default:return{points:e===`rtl`?[`tr`,`br`]:[`tl`,`bl`],offset:[0,4],overflow:n}}}function vd(e,t){let{allowClear:n=!0}=e,{clearIcon:r,removeIcon:i}=vr(Object.assign(Object.assign({},e),{prefixCls:t,componentName:`DatePicker`}));return[Z.useMemo(()=>n!==!1&&Object.assign({clearIcon:r},n===!0?{}:n),[n,r]),i]}var[yd,bd]=[`week`,`WeekPicker`],[xd,Sd]=[`month`,`MonthPicker`],[Cd,wd]=[`year`,`YearPicker`],[Td,Ed]=[`quarter`,`QuarterPicker`],[ef,tf]=[`time`,`TimePicker`],nf=e=>Z.createElement(S,Object.assign({size:`small`,type:`primary`},e));function rf(e){return Z.useMemo(()=>Object.assign({button:nf},e),[e])}var af=function(e,t){var n={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&typeof Object.getOwnPropertySymbols==`function`)for(var i=0,r=Object.getOwnPropertySymbols(e);i<r.length;i++)t.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(e,r[i])&&(n[r[i]]=e[r[i]]);return n},of=e=>Z.forwardRef((t,n)=>{let{prefixCls:r,getPopupContainer:i,components:a,className:o,style:s,placement:c,size:l,disabled:u,bordered:d=!0,placeholder:f,popupClassName:p,dropdownClassName:m,status:h,rootClassName:g,variant:_,picker:v}=t,y=af(t,[`prefixCls`,`getPopupContainer`,`components`,`className`,`style`,`placement`,`size`,`disabled`,`bordered`,`placeholder`,`popupClassName`,`dropdownClassName`,`status`,`rootClassName`,`variant`,`picker`]),b=Z.useRef(null),{getPrefixCls:x,direction:S,getPopupContainer:C,rangePicker:w}=Z.useContext(L),T=x(`picker`,r),{compactSize:E,compactItemClassnames:O}=le(T,S),k=x(),[A,j]=_n(`rangePicker`,_,d),M=ie(T),[N,P,F]=cd(T,M),[I]=vd(t,T),ee=rf(a),R=hr(e=>l??E??e),te=Z.useContext(D),ne=u??te,{hasFeedback:re,status:ae,feedbackIcon:oe}=Z.useContext(et),se=Z.createElement(Z.Fragment,null,v===ef?Z.createElement(fd,null):Z.createElement(ud,null),re&&oe);Z.useImperativeHandle(n,()=>b.current);let[z]=ti(`Calendar`,yi),ce=Object.assign(Object.assign({},z),t.locale),[B]=ur(`DatePicker`,t.popupStyle?.zIndex);return N(Z.createElement(pa,{space:!0},Z.createElement(vu,Object.assign({separator:Z.createElement(`span`,{"aria-label":`to`,className:`${T}-separator`},Z.createElement(md,null)),disabled:ne,ref:b,popupAlign:_d(S,c),placement:c,placeholder:gd(ce,v,f),suffixIcon:se,prevIcon:Z.createElement(`span`,{className:`${T}-prev-icon`}),nextIcon:Z.createElement(`span`,{className:`${T}-next-icon`}),superPrevIcon:Z.createElement(`span`,{className:`${T}-super-prev-icon`}),superNextIcon:Z.createElement(`span`,{className:`${T}-super-next-icon`}),transitionName:`${k}-slide-up`,picker:v},y,{className:(0,vo.default)({[`${T}-${R}`]:R,[`${T}-${A}`]:j},Cr(T,fi(ae,h),re),P,O,o,w?.className,F,M,g),style:Object.assign(Object.assign({},w?.style),s),locale:ce.lang,prefixCls:T,getPopupContainer:i||C,generateConfig:e,components:ee,direction:S,classNames:{popup:(0,vo.default)(P,p||m,F,M,g)},styles:{popup:Object.assign(Object.assign({},t.popupStyle),{zIndex:B})},allowClear:I}))))}),sf=function(e,t){var n={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&typeof Object.getOwnPropertySymbols==`function`)for(var i=0,r=Object.getOwnPropertySymbols(e);i<r.length;i++)t.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(e,r[i])&&(n[r[i]]=e[r[i]]);return n},cf=e=>{let t=(t,n)=>{let r=n===tf?`timePicker`:`datePicker`;return Z.forwardRef((n,i)=>{let{prefixCls:a,getPopupContainer:o,components:s,style:c,className:l,rootClassName:u,size:d,bordered:f,placement:p,placeholder:m,popupClassName:h,dropdownClassName:g,disabled:_,status:v,variant:y,onCalendarChange:b}=n,x=sf(n,[`prefixCls`,`getPopupContainer`,`components`,`style`,`className`,`rootClassName`,`size`,`bordered`,`placement`,`placeholder`,`popupClassName`,`dropdownClassName`,`disabled`,`status`,`variant`,`onCalendarChange`]),{getPrefixCls:S,direction:C,getPopupContainer:w,[r]:T}=Z.useContext(L),E=S(`picker`,a),{compactSize:O,compactItemClassnames:k}=le(E,C),A=Z.useRef(null),[j,M]=_n(`datePicker`,y,f),N=ie(E),[P,F,I]=cd(E,N);Z.useImperativeHandle(i,()=>A.current);let ee={showToday:!0},R=t||n.picker,te=S(),{onSelect:ne,multiple:re}=x,ae=ne&&t===`time`&&!re,oe=(e,t,n)=>{b?.(e,t,n),ae&&ne(e)},[se,z]=vd(n,E),ce=rf(s),B=hr(e=>d??O??e),V=Z.useContext(D),ue=_??V,{hasFeedback:de,status:H,feedbackIcon:fe}=Z.useContext(et),pe=Z.createElement(Z.Fragment,null,R===`time`?Z.createElement(fd,null):Z.createElement(ud,null),de&&fe),[me]=ti(`DatePicker`,yi),he=Object.assign(Object.assign({},me),n.locale),[U]=ur(`DatePicker`,n.popupStyle?.zIndex);return P(Z.createElement(pa,{space:!0},Z.createElement(Su,Object.assign({ref:A,placeholder:hd(he,R,m),suffixIcon:pe,dropdownAlign:_d(C,p),placement:p,prevIcon:Z.createElement(`span`,{className:`${E}-prev-icon`}),nextIcon:Z.createElement(`span`,{className:`${E}-next-icon`}),superPrevIcon:Z.createElement(`span`,{className:`${E}-super-prev-icon`}),superNextIcon:Z.createElement(`span`,{className:`${E}-super-next-icon`}),transitionName:`${te}-slide-up`,picker:t,onCalendarChange:oe},ee,x,{locale:he.lang,className:(0,vo.default)({[`${E}-${B}`]:B,[`${E}-${j}`]:M},Cr(E,fi(H,v),de),F,k,T?.className,l,I,N,u),style:Object.assign(Object.assign({},T?.style),c),prefixCls:E,getPopupContainer:o||w,generateConfig:e,components:ce,direction:C,disabled:ue,classNames:{popup:(0,vo.default)(F,I,N,u,h||g)},styles:{popup:Object.assign(Object.assign({},n.popupStyle),{zIndex:U})},allowClear:se,removeIcon:z}))))})},n=t(),r=t(yd,bd),i=t(xd,Sd),a=t(Cd,wd),o=t(Td,Ed);return{DatePicker:n,WeekPicker:r,MonthPicker:i,YearPicker:a,TimePicker:t(ef,tf),QuarterPicker:o}},lf=e=>{let{DatePicker:t,WeekPicker:n,MonthPicker:r,YearPicker:i,TimePicker:a,QuarterPicker:o}=cf(e),s=of(e),c=t;return c.WeekPicker=n,c.MonthPicker=r,c.YearPicker=i,c.RangePicker=s,c.TimePicker=a,c.QuarterPicker=o,c},uf=lf(_o);function df(e){let t=_d(e.direction,e.placement);return t.overflow.adjustY=!1,t.overflow.adjustX=!1,Object.assign(Object.assign({},e),{dropdownAlign:t})}uf._InternalPanelDoNotUseOrYouWillBeFired=xt(uf,`picker`,null,df),uf._InternalRangePanelDoNotUseOrYouWillBeFired=xt(uf.RangePicker,`picker`,null,df),uf.generatePicker=lf;var ff=20,pf=class{renderer;maximumBytes;target=null;key=null;broken=!1;captures=0;reuses=0;scene=new or;camera=new Cn;material=new en({glslVersion:gr,uniforms:{color:{value:null},depth:{value:null}},vertexShader:`out vec2 uvCopy;
      void main() { uvCopy = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
      layout(location = 0) out highp vec4 outputColor;
      in vec2 uvCopy;
      uniform sampler2D color;
      uniform sampler2D depth;
      void main() {
        vec4 value = texture(color, uvCopy);
        if (value.a == 0.0) discard;
        #ifdef TONE_MAPPING
          value.rgb = toneMapping(value.rgb);
        #endif
        outputColor = linearToOutputTexel(value);
        // Offscreen capture uses [0,1]; restore the host framebuffer's actual
        // depth range, including MapLibre's reserved overlay range.
        gl_FragDepth = mix(gl_DepthRange.near, gl_DepthRange.far, texture(depth, uvCopy).r);
      }`,depthTest:!0,depthFunc:3,depthWrite:!0,transparent:!0,blending:1});quad=new dt(new vt(2,2),this.material);constructor(e,t=256*1024**2){this.renderer=e,this.maximumBytes=t,this.quad.frustumCulled=!1,this.scene.add(this.quad)}get stats(){return{captures:this.captures,reuses:this.reuses,bytes:this.target?this.target.width*this.target.height*ff:0,broken:this.broken}}invalidate(){this.key=null}render(e,t,n,r){let a=this.renderer;if(this.broken||!Number.isInteger(t)||!Number.isInteger(n)||t<1||n<1||t>a.capabilities.maxTextureSize||n>a.capabilities.maxTextureSize||t*n*ff>this.maximumBytes||!a.extensions.has(`EXT_color_buffer_float`))return this.releaseTarget(),r(),!1;let o=a.getRenderTarget(),s=a.getActiveCubeFace(),c=a.getActiveMipmapLevel(),l=a.getViewport(new ua),u=a.getScissor(new ua),d=a.getScissorTest(),f=a.getClearColor(new la),p=a.getClearAlpha(),m=a.autoClear,h=()=>{a.setRenderTarget(o,s,c),a.setViewport(l),a.setScissor(u),a.setScissorTest(d),a.setClearColor(f,p),a.autoClear=m};try{if(this.target?.width!==t||this.target?.height!==n){this.releaseTarget(),this.target=new xa(t,n,{type:v,format:i,minFilter:vi,magFilter:vi,depthTexture:new Ce(t,n,Er),samples:0});try{a.initRenderTarget(this.target)}catch{return this.broken=!0,this.releaseTarget(),h(),r(),!1}}let s=JSON.stringify([e,t,n,a.outputColorSpace,a.toneMapping,a.toneMappingExposure,o?.texture.colorSpace]);return a.autoClear=!1,this.key===s?this.reuses+=1:(this.key=null,a.setRenderTarget(this.target),a.setViewport(new ua(0,0,t,n)),a.setScissorTest(!1),a.setClearColor(0,0),a.clear(!0,!0,!1),r(),this.key=s,this.captures+=1),h(),a.autoClear=!1,this.material.uniforms.color.value=this.target.texture,this.material.uniforms.depth.value=this.target.depthTexture,a.render(this.scene,this.camera),!0}catch(e){throw this.invalidate(),e}finally{h()}}releaseTarget(){this.target?.depthTexture?.dispose(),this.target?.dispose(),this.target=null,this.key=null}dispose(){this.releaseTarget(),this.broken=!0,this.material.dispose(),this.quad.geometry.dispose()}},Q=fr(),mf=e(br()),hf=3,gf=64,_f=.01,vf=(e,t,n)=>Math.min(n**2,Math.max(gf**2,Math.floor(e!==void 0&&Number.isFinite(e)&&e>0?e:t))),yf=(e,t)=>{let{mapSize:n,maxMapSize:r,elevationSine:i,sunDiscGuardMeters:a,groundTexelFit:o}=t,s=e.right-e.left+2*a,c=e.top-e.bottom+2*a,l=Math.max(_f,Math.abs(i)),u=2*(o?3.5:hf),d=n,f=n,p=!1,m=!1,h=t.groundTexelTargetMeters;if(h!==void 0&&(!Number.isFinite(h)||h<=0))throw RangeError(`Shadow ground texel target must be positive and finite`);if(h!==void 0){let e=e=>Math.max(gf,2**Math.ceil(Math.log2(e))),t=e(s/h+u),n=e(c/(h*l)+u);d=Math.min(r,t),f=Math.min(r,n),p=d<t||f<n}else if(o){let e=s*l/c,i=t.mapTexelBudget??n*n,a=u*(e+1),o=i-u*u,h=2*o/(a+Math.sqrt(a**2+4*e*o)),g=e*h+u,_=h+u;p=g>r||_>r;let v=Math.max(s,c)/(n-u),y=Math.min(n,Math.max(gf,Math.ceil((s/v+u)/gf)*gf)),b=Math.min(n,Math.max(gf,Math.ceil((c/v+u)/gf)*gf));m=g<y||_<b;let x=Math.min(Math.max(g,y,i/r),r,i/b),S=e=>Math.floor(e/gf+1e-9)*gf;d=Math.max(y,S(x)),f=Math.max(b,S(Math.min(r,i/d)))}let g=t.mapDimensions;g&&(m||=d!==g.width||f!==g.height,d=g.width,f=g.height);let _=s/Math.max(1,d-u),v=c/Math.max(1,f-u),y=Math.max(_,v,2**-52),b=o?_:y,x=o?v:y,S=Math.round((e.left+e.right)/2/b)*b,C=Math.round((e.bottom+e.top)/2/x)*x,w=b*d,T=x*f;return{left:S-w/2,right:S+w/2,bottom:C-T/2,top:C+T/2,mapWidth:d,mapHeight:f,metersPerTexelX:b,metersPerTexelY:x,guardMetersX:b*hf,guardMetersY:x*hf,groundTexelWidthMeters:b,groundTexelHeightMeters:Math.abs(i)>2**-52?x/Math.abs(i):1/0,groundTexelFitLimited:o&&(p||m||Math.abs(i)<_f)}},bf=(e,t,n)=>{if(n<=0)return{planarMeters:0,depthMeters:0};let r=Math.sqrt(Math.max(0,1-t**2)),i=r>Math.sin(n)?Math.asin(Math.sin(n)/r):Math.PI;return{planarMeters:2*e*Math.sin(Math.min(Math.PI,i+n)/2),depthMeters:2*e*Math.sin(n/2)}},xf=e=>{let t=Math.floor(e/2)+1,n=e%2==0?1:-1;return[n*(t*.7548776662466927%1-.5),n*(t*.5698402909980532%1-.5)]},Sf=n((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0,e.default={items_per_page:`/ Seite`,jump_to:`Gehe zu`,jump_to_confirm:`bestätigen`,page:`Seite`,prev_page:`Vorherige Seite`,next_page:`Nächste Seite`,prev_5:`5 Seiten zurück`,next_5:`5 Seiten vor`,prev_3:`3 Seiten zurück`,next_3:`3 Seiten vor`,page_size:`Page Size`}})),Cf=n(((e,t)=>{var n=oi();function r(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}t.exports=function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t]==null?{}:arguments[t];t%2?r(Object(i),!0).forEach(function(t){n(e,t,i[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(i)):r(Object(i)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(i,t))})}return e},t.exports.__esModule=!0,t.exports.default=t.exports})),wf=n((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.commonLocale=void 0,e.commonLocale={yearFormat:`YYYY`,dayFormat:`D`,cellMeridiemFormat:`A`,monthBeforeYear:!0}})),Tf=n((e=>{var t=Ci().default;Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var n=t(Cf()),r=wf();e.default=(0,n.default)((0,n.default)({},r.commonLocale),{},{locale:`de_DE`,today:`Heute`,now:`Jetzt`,backToToday:`Zurück zu Heute`,ok:`OK`,clear:`Zurücksetzen`,month:`Monat`,year:`Jahr`,timeSelect:`Zeit wählen`,dateSelect:`Datum wählen`,monthSelect:`Wähle einen Monat`,yearSelect:`Wähle ein Jahr`,decadeSelect:`Wähle ein Jahrzehnt`,dateFormat:`D.M.YYYY`,dateTimeFormat:`D.M.YYYY HH:mm:ss`,previousMonth:`Vorheriger Monat (PageUp)`,nextMonth:`Nächster Monat (PageDown)`,previousYear:`Vorheriges Jahr (Ctrl + left)`,nextYear:`Nächstes Jahr (Ctrl + right)`,previousDecade:`Vorheriges Jahrzehnt`,nextDecade:`Nächstes Jahrzehnt`,previousCentury:`Vorheriges Jahrhundert`,nextCentury:`Nächstes Jahrhundert`})})),Ef=n((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0,e.default={placeholder:`Zeit auswählen`,rangePlaceholder:[`Startzeit`,`Endzeit`]}})),ep=n((e=>{var t=Ci().default;Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var n=t(Tf()),r=t(Ef());e.default={lang:Object.assign({placeholder:`Datum auswählen`,rangePlaceholder:[`Startdatum`,`Enddatum`],shortWeekDays:[`So`,`Mo`,`Di`,`Mi`,`Do`,`Fr`,`Sa`],shortMonths:[`Jan`,`Feb`,`Mär`,`Apr`,`Mai`,`Jun`,`Jul`,`Aug`,`Sep`,`Okt`,`Nov`,`Dez`]},n.default),timePickerLocale:Object.assign({},r.default)}})),tp=n((e=>{var t=Ci().default;Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0,e.default=t(ep()).default})),np=n((e=>{var t=Ci().default;Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var n=t(Sf()),r=t(tp()),i=t(ep()),a=t(Ef()),o="${label} ist nicht gültig. ${type} erwartet";e.default={locale:`de`,Pagination:n.default,DatePicker:i.default,TimePicker:a.default,Calendar:r.default,global:{placeholder:`Bitte auswählen`},Table:{filterTitle:`Filter-Menü`,filterConfirm:`OK`,filterReset:`Zurücksetzen`,filterEmptyText:`Keine Filter`,filterSearchPlaceholder:`Suche in Filtern`,filterCheckall:`Alle auswählen`,selectAll:`Selektiere Alle`,selectInvert:`Selektion Invertieren`,selectionAll:`Wählen Sie alle Daten aus`,sortTitle:`Sortieren`,emptyText:`Keine Daten`,expand:`Zeile erweitern`,collapse:`Zeile reduzieren`,triggerDesc:`Klicken zur absteigenden Sortierung`,triggerAsc:`Klicken zur aufsteigenden Sortierung`,cancelSort:`Klicken zum Abbrechen der Sortierung`},Tour:{Next:`Weiter`,Previous:`Zurück`,Finish:`Fertig`},Modal:{okText:`OK`,cancelText:`Abbrechen`,justOkText:`OK`},Popconfirm:{okText:`OK`,cancelText:`Abbrechen`},Transfer:{titles:[``,``],searchPlaceholder:`Suchen`,itemUnit:`Eintrag`,itemsUnit:`Einträge`,remove:`Entfernen`,selectCurrent:`Alle auf aktueller Seite auswählen`,removeCurrent:`Auswahl auf aktueller Seite aufheben`,selectAll:`Alle auswählen`,removeAll:`Auswahl aufheben`,selectInvert:`Auswahl umkehren`},Upload:{uploading:`Hochladen...`,removeFile:`Datei entfernen`,uploadError:`Fehler beim Hochladen`,previewFile:`Dateivorschau`,downloadFile:`Download-Datei`},Empty:{description:`Keine Daten`},Text:{edit:`Bearbeiten`,copy:`Kopieren`,copied:`Kopiert`,expand:`Erweitern`},Form:{defaultValidateMessages:{default:"Feld-Validierungsfehler: ${label}",required:"Bitte geben Sie ${label} an",enum:"${label} muss eines der folgenden sein [${enum}]",whitespace:"${label} darf kein Leerzeichen sein",date:{format:"${label} ist ein ungültiges Datumsformat",parse:"${label} kann nicht in ein Datum umgewandelt werden",invalid:"${label} ist ein ungültiges Datum"},types:{string:o,method:o,array:o,object:o,number:o,date:o,boolean:o,integer:o,float:o,regexp:o,email:o,url:o,hex:o},string:{len:"${label} muss genau ${len} Zeichen lang sein",min:"${label} muss mindestens ${min} Zeichen lang sein",max:"${label} darf höchstens ${max} Zeichen lang sein",range:"${label} muss zwischen ${min} und ${max} Zeichen lang sein"},number:{len:"${label} muss gleich ${len} sein",min:"${label} muss mindestens ${min} sein",max:"${label} darf maximal ${max} sein",range:"${label} muss zwischen ${min} und ${max} liegen"},array:{len:"Es müssen ${len} ${label} sein",min:"Es müssen mindestens ${min} ${label} sein",max:"Es dürfen maximal ${max} ${label} sein",range:"Die Anzahl an ${label} muss zwischen ${min} und ${max} liegen"},pattern:{mismatch:"${label} entspricht nicht dem ${pattern} Muster"}}},Image:{preview:`Vorschau`},QRCode:{expired:`QR-Code abgelaufen`,refresh:`Aktualisieren`}}})),rp=e(n(((e,t)=>{t.exports=np()}))()),ip=(e,t,n)=>Sa(t,n)??e,ap=(e,t,n,r)=>ip(e,{...e,year:t,dayOfYear:n},r),op=(e,t,n=new Date)=>ip(e,{...lt(n,e.timeZone),minutes:e.minutes},t),sp=(e,t,n=new Date)=>{let r=lt(n,e.timeZone);return Sa(r,t)??e},cp=new WeakMap,lp=e=>{let t=cp.get(e);return t||(t={owners:new Set,listeners:new Set},cp.set(e,t)),t},up=e=>{let t=Z.useMemo(()=>Symbol(`shadow-time-control`),[e]),n=Z.useCallback(n=>{if(!e)return;let r=lp(e),i=r.owners.size>0;n?r.owners.add(t):r.owners.delete(t),i!==r.owners.size>0&&r.listeners.forEach(e=>e())},[e,t]);return Z.useEffect(()=>()=>n(!1),[n]),n},dp=e=>{let t=Z.useCallback(t=>{if(!e)return()=>void 0;let{listeners:n}=lp(e);return n.add(t),()=>{n.delete(t)}},[e]),n=Z.useCallback(()=>e!==null&&(cp.get(e)?.owners.size??0)>0,[e]);return Z.useSyncExternalStore(t,n,()=>!1)},fp=(e,t)=>({latitude:e?.latitude??t.latitude,longitude:e?.longitude??t.longitude}),pp=(e,t)=>e.latitude===t.latitude&&e.longitude===t.longitude,mp=(e,t,n)=>{let r=e?.getCenter();return fp(r?{latitude:r.lat,longitude:r.lng}:null,{latitude:t,longitude:n})},hp=(e,t,n)=>{let[r,i]=Z.useState(()=>mp(e,t,n));return Z.useEffect(()=>{let r=()=>{let r=mp(e,t,n);i(e=>pp(e,r)?e:r)};if(r(),e)return e.on(p.MOVE_END,r),()=>{e.off(p.MOVE_END,r)}},[t,n,e]),r},gp=`flex h-9 min-w-0 items-center justify-center whitespace-nowrap rounded-md border border-neutral-300 bg-white px-1 text-center text-sm text-neutral-800 transition-colors hover:border-amber-500 hover:text-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/40`,_p=`h-8 whitespace-nowrap border-r border-neutral-300 px-3 text-sm text-neutral-700 transition-colors last:border-r-0 hover:text-amber-700`,vp=[{label:`120 FPS`,value:bn.FPS_120},{label:`60 FPS`,value:bn.FPS_60},{label:`30 FPS`,value:bn.FPS_30},{label:`Ultra`,value:bn.ULTRA}],yp=[{label:`0,25 px`,value:.25},{label:`0,5 px`,value:.5},{label:`1 px`,value:1},{label:`2 px`,value:2},{label:`4 px`,value:4}],bp=[{value:xr.HDR_16,label:`HDR · 16 Bit (Experiment)`},{value:xr.HDR_16_32,label:`HDR · 16/32 Bit (Standard)`},{value:xr.HDR_32,label:`HDR · 32 Bit (ohne MSAA)`},{value:xr.SDR_8,label:`SDR · 8 Bit (Experiment)`}],xp=e=>`${String(e).padStart(2,`0`)}:00`,Sp=(e,t,n)=>({"--shadow-range-progress":`${n>t?Math.max(0,Math.min(100,(e-t)/(n-t)*100)):0}%`});n(((e,t,n)=>{var r;(function(n,i){typeof e==`object`&&t!==void 0?t.exports=i(Ea()):typeof r==`function`&&r.amd?r([`dayjs`],i):(n=typeof globalThis<`u`?globalThis:n||self).dayjs_locale_de=i(n.dayjs)})(n,(function(e){var t=e&&typeof e==`object`&&`default`in e?e:{default:e},n={s:`ein paar Sekunden`,m:[`eine Minute`,`einer Minute`],mm:`%d Minuten`,h:[`eine Stunde`,`einer Stunde`],hh:`%d Stunden`,d:[`ein Tag`,`einem Tag`],dd:[`%d Tage`,`%d Tagen`],M:[`ein Monat`,`einem Monat`],MM:[`%d Monate`,`%d Monaten`],y:[`ein Jahr`,`einem Jahr`],yy:[`%d Jahre`,`%d Jahren`]};function r(e,t,r){var i=n[r];return Array.isArray(i)&&(i=i[+!t]),i.replace(`%d`,e)}var i={name:`de`,weekdays:`Sonntag_Montag_Dienstag_Mittwoch_Donnerstag_Freitag_Samstag`.split(`_`),weekdaysShort:`So._Mo._Di._Mi._Do._Fr._Sa.`.split(`_`),weekdaysMin:`So_Mo_Di_Mi_Do_Fr_Sa`.split(`_`),months:`Januar_Februar_März_April_Mai_Juni_Juli_August_September_Oktober_November_Dezember`.split(`_`),monthsShort:`Jan._Feb._März_Apr._Mai_Juni_Juli_Aug._Sept._Okt._Nov._Dez.`.split(`_`),ordinal:function(e){return e+`.`},weekStart:1,yearStart:4,formats:{LTS:`HH:mm:ss`,LT:`HH:mm`,L:`DD.MM.YYYY`,LL:`D. MMMM YYYY`,LLL:`D. MMMM YYYY HH:mm`,LLLL:`dddd, D. MMMM YYYY HH:mm`},relativeTime:{future:`in %s`,past:`vor %s`,s:r,m:r,mm:r,h:r,hh:r,d:r,dd:r,M:r,MM:r,y:r,yy:r}};return t.default.locale(i,null,!0),i}))}))();var Cp=[{minimumElevationDegrees:ge,color:`#d97706`,label:`Tag`},{minimumElevationDegrees:-6,color:`#a8a29e`,label:`Bürgerliche Dämmerung`},{minimumElevationDegrees:-12,color:`#64748b`,label:`Nautische Dämmerung`},{minimumElevationDegrees:-18,color:`#334155`,label:`Astronomische Dämmerung`}],wp=`#0f172a`,Tp=`${Cp.map(({label:e})=>e).join(` · `)} · Nacht`,Ep=({config:e,libreMap:t,state:n,setState:r,dateState:i,setDateState:a,onTimeInteractionChange:o,showYearSlider:s=!1,compact:c=!1})=>{let{latitude:u=j.latitude,longitude:d=j.longitude}=e??{},f=up(t),p=e=>{f(e),o?.(e)},m=hp(t,u,d),[g,_]=Z.useState(!1),v=i,y=v?.year,b=v?.timeZone,x=v?.minutes,S=Z.useMemo(()=>new Intl.DateTimeFormat(`de-DE`,{timeZone:b,timeZoneName:`short`}),[b]),{latitude:C,longitude:w}=m,T=Z.useMemo(()=>s&&!c&&y&&b?Cp.map(e=>({...e,windows:E({year:y,timeZone:b},{latitude:C,longitude:w},{minimumElevationDegrees:e.minimumElevationDegrees})})):[],[s,c,y,b,C,w]),D=Z.useMemo(()=>{let e=[],t=``,n=T[0]?.windows.length??0;for(let r=0;r<n;r+=1){let i=T.find(({windows:e})=>{let t=e[r];return t.polarDay||!t.polarNight&&x!==void 0&&x>=t.sunriseMinutes&&x<=t.sunsetMinutes})?.color??wp;if(i===t)continue;let a=r===0?0:(r-.5)/(n-1)*100;t&&e.push(`${t} ${a}%`),e.push(`${i} ${a}%`),t=i}return e.length?`linear-gradient(to right, ${e.join(`, `)}, ${t} 100%)`:void 0},[T,x]),O=Z.useMemo(()=>v?T[0]?.windows[v.dayOfYear-1]??at(v,m):null,[m,v,T]),k=Z.useMemo(()=>v?(0,oo.default)(new Date(Date.UTC(v.year,0,v.dayOfYear))).locale(`de`):null,[v]);if(!n||!v||!O||!k)return null;let A=s&&!c?S.formatToParts(I(v)).find(({type:e})=>e===`timeZoneName`)?.value:void 0,N=n.animationDaylightOnly===!1?0:Math.ceil(O.sunriseMinutes),P=n.animationDaylightOnly===!1?1439:Math.floor(O.sunsetMinutes),F=V(Math.ceil(O.sunriseMinutes)),L=V(Math.floor(O.sunsetMinutes)),ee=V(O.solarNoonMinutes),te=O.polarDay?1440:O.polarNight?0:Math.round(Math.max(0,O.sunsetMinutes-O.sunriseMinutes)),ne=`${Math.floor(te/60)} h ${String(te%60).padStart(2,`0`)} min`,ie=[...T.flatMap(({windows:e,color:t})=>{let n=e[v.dayOfYear-1];if(n.polarNight)return[];let r=n.polarDay?0:n.sunriseMinutes/1440*100,i=n.polarDay?100:n.sunsetMinutes/1440*100;return`linear-gradient(to right, transparent 0 ${r}%, ${t} ${r}% ${i}%, transparent ${i}% 100%)`}),wp].join(`, `),ae=e=>{a(s?e:ip(v,e,m))},oe={onPointerDown:e=>{e.currentTarget.setPointerCapture(e.pointerId),p(!0)},onPointerUp:()=>p(!1),onPointerCancel:()=>p(!1),onLostPointerCapture:()=>p(!1),onKeyDown:e=>{[`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`,`Home`,`End`,`PageUp`,`PageDown`].includes(e.key)&&p(!0)},onKeyUp:()=>p(!1),onBlur:()=>p(!1)},se=e=>{let t=!!(n.isAnimating&&(n.animationMode??_i.DAY)===e),i=e===_i.YEAR;return Q.jsx(`button`,{type:`button`,className:`${i&&s?`shadow-simulation-header-year-play`:`shadow-simulation-header-play`} flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-600 hover:bg-amber-100`,"aria-label":`${s?i?`Jahreslauf`:`Tageslauf`:`Animation`} ${t?`pausieren`:`starten`}`,"aria-pressed":t,onClick:()=>r({...n,enabled:s?!0:n.enabled,animationMode:e,isAnimating:!t}),children:Q.jsx(Ee,{icon:t?pt:me})})};return Q.jsx(`div`,{className:`shadow-simulation-header-controls text-sm text-neutral-700${s?` shadow-simulation-dual-time`:``}${c?` shadow-simulation-dual-time--compact`:``}`,"data-test-id":`shadow-simulation-header-controls`,children:Q.jsxs(`div`,{className:`shadow-simulation-header-layout`,children:[Q.jsxs(`div`,{className:`shadow-simulation-header-date grid grid-cols-[28px_minmax(0,118px)_28px] items-center`,children:[Q.jsx(`button`,{type:`button`,className:`flex h-9 w-7 items-center justify-center rounded-full hover:bg-neutral-100`,"aria-label":`Vorheriger Tag`,hidden:s,onClick:()=>ae({...v,...nt(v,-1)}),children:Q.jsx(Ee,{icon:M})}),Q.jsxs(`div`,{className:`relative min-w-0 justify-self-center`,children:[Q.jsxs(`button`,{type:`button`,className:`flex h-9 max-w-full items-center gap-1.5 whitespace-nowrap rounded-md px-1 tabular-nums hover:bg-neutral-100`,"aria-label":`Datum auswählen`,title:cr(v),"aria-expanded":g,onClick:()=>_(!0),children:[Q.jsx(Ee,{icon:lr,className:`shrink-0 text-neutral-500`}),Q.jsx(`span`,{className:`truncate`,children:cr(v,s&&!c)})]}),s&&!c&&Q.jsxs(`span`,{className:`shadow-simulation-day-length`,title:`Zeit zwischen Sonnenaufgang und Sonnenuntergang`,children:[`Tageslänge `,ne]}),Q.jsx(uf,{open:g,value:k,locale:rp.default.DatePicker,format:`D. MMMM YYYY`,allowClear:!1,inputReadOnly:!0,getPopupContainer:e=>e.parentElement??e,onOpenChange:_,onChange:e=>{e&&(ae({...v,year:e.year(),dayOfYear:h(e.year(),e.month(),e.date())}),_(!1))},className:`pointer-events-none absolute left-0 top-full h-0 w-0 overflow-hidden p-0 opacity-0`,"aria-label":`Datum auswählen`})]}),Q.jsx(`button`,{type:`button`,className:`flex h-9 w-7 items-center justify-center rounded-full hover:bg-neutral-100`,"aria-label":`Nächster Tag`,hidden:s,onClick:()=>ae({...v,...nt(v,1)}),children:Q.jsx(Ee,{icon:R})})]}),s&&se(_i.YEAR),s&&!c&&Q.jsxs(`div`,{className:`shadow-simulation-header-year-range shadow-simulation-slider`,title:Tp,style:{"--shadow-range-background":D},children:[Q.jsx(`input`,{...oe,type:`range`,min:1,max:ha(v.year),step:1,value:v.dayOfYear,onChange:e=>ae({...v,dayOfYear:Number(e.currentTarget.value)}),className:`shadow-simulation-range cursor-pointer`,"aria-label":`Tag des Jahres`,"aria-valuetext":cr(v),"data-test-id":`shadow-simulation-ribbon-year`}),Q.jsx(`div`,{className:`shadow-simulation-slider-ticks`,"aria-hidden":`true`,children:re(v.year).map(({dayOfYear:e,label:t},n)=>Q.jsx(`span`,{style:{left:`${(e-1)/(ha(v.year)-1)*100}%`},title:t,children:n%3==0?t.slice(0,3):null},e))})]}),Q.jsx(`span`,{className:`shadow-simulation-header-divider h-7 w-px bg-neutral-200`,"aria-hidden":`true`,hidden:s}),Q.jsxs(`label`,{className:`shadow-simulation-header-time m-0 flex h-9 w-fit cursor-pointer items-center gap-1.5 rounded-md px-1 hover:bg-neutral-100`,children:[Q.jsx(Ee,{icon:l,className:`shrink-0 text-neutral-500`}),Q.jsx(`input`,{type:`time`,value:V(s?Math.floor(v.minutes):v.minutes),min:V(s?0:N),max:V(s?1439:P),step:60,onClick:e=>{try{e.currentTarget.showPicker()}catch{}},onChange:e=>{let[t,n]=e.currentTarget.value.split(`:`).map(Number);Number.isFinite(t)&&Number.isFinite(n)&&ae({...v,minutes:t*60+n})},className:`shadow-simulation-time-input w-[46px] cursor-pointer bg-transparent p-0 text-sm font-medium leading-none tabular-nums text-neutral-800 outline-none`,"aria-label":`Uhrzeit auswählen`,"data-test-id":`shadow-simulation-time-input`}),A&&Q.jsx(`span`,{className:`shadow-simulation-time-zone`,title:v.timeZone,children:A})]}),(!s||!c)&&Q.jsxs(`div`,{className:`shadow-simulation-header-range shadow-simulation-slider`,title:s?Tp:void 0,style:s?{"--shadow-range-background":ie}:void 0,children:[Q.jsx(`input`,{...oe,type:`range`,min:s?0:N,max:s?1440:P,step:1,value:v.minutes,disabled:s&&O.polarNight,onChange:e=>{let t={...v,minutes:Number(e.currentTarget.value)},n=s?Sa(t,m):t;n&&ae(n)},className:`shadow-simulation-range cursor-pointer`,style:s?void 0:Sp(v.minutes,N,P),"aria-label":`Uhrzeit`,"aria-valuetext":s?`${V(Math.floor(v.minutes))}; Sonnenaufgang ${F}, Sonnenhöchststand ${ee}, Sonnenuntergang ${L}`:void 0,"data-test-id":`shadow-simulation-ribbon-time`}),s&&Q.jsxs(Q.Fragment,{children:[Q.jsx(`div`,{className:`shadow-simulation-sun-markers`,"aria-hidden":`true`,children:[{minutes:O.sunriseMinutes,label:`Sonnenaufgang`,time:F,direction:1},{minutes:O.solarNoonMinutes,label:`Sonnenhöchststand`,time:ee,direction:0},{minutes:O.sunsetMinutes,label:`Sonnenuntergang`,time:L,direction:-1}].filter(({direction:e})=>e===0||!O.polarDay&&!O.polarNight).map(e=>Q.jsxs(`span`,{style:{left:`${e.minutes/1440*100}%`},title:`${e.label} ${e.time}`,children:[e.direction===0?Q.jsx(Ee,{icon:Si}):Q.jsxs(`svg`,{viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[Q.jsx(`path`,{d:`M1 12h14M4 12a4 4 0 0 1 8 0M1 8l1.5 1M15 8l-1.5 1M3 4l1 1M13 4l-1 1M8 1v5`}),Q.jsx(`path`,{d:e.direction===1?`m6 3 2-2 2 2`:`m6 4 2 2 2-2`})]}),Q.jsx(`span`,{className:`shadow-simulation-sun-time`,children:e.time})]},e.label))}),Q.jsx(`div`,{className:`shadow-simulation-slider-ticks`,"aria-hidden":`true`,children:Array.from({length:25},(e,t)=>Q.jsx(`span`,{style:{left:`${t/24*100}%`},children:t%6==0?String(t).padStart(2,`0`):null},t))})]})]}),se(s?_i.DAY:n.animationMode??_i.DAY)]})})},em=({value:e,onChange:t})=>Q.jsx(`div`,{role:`group`,"aria-label":`Animationsgeschwindigkeit`,className:`flex shrink-0 overflow-hidden rounded-md border border-neutral-300`,children:[1,4,12].map(n=>Q.jsxs(`button`,{type:`button`,className:`${_p} px-3 ${e===n?`bg-amber-50 font-medium text-amber-700`:`bg-white`}`,"aria-pressed":e===n,onClick:()=>t(n),children:[n,`×`]},n))}),tm=1e3/30,nm=({dateState:e,setDateState:t,location:n,shadowState:r,onFrame:i,realtime:a=!1})=>{let o=Z.useRef(null),s=Z.useRef(null),c=Z.useRef(e),l=Z.useRef(e),u=Z.useRef(t),d=Z.useRef(i);l.current=e,u.current=t,d.current=i;let{animationMode:f,animationSpeed:p,animationCycleSeconds:m,animationDaylightOnly:h,enabled:_,isAnimating:v}=r,y=_&&(v??!1);return Z.useEffect(()=>{let t=e!==c.current;c.current=e,t&&(e===s.current&&y||(o.current=null))},[y,e]),Z.useEffect(()=>{if(!y)return;let e={animationMode:f,animationSpeed:p,animationCycleSeconds:m,animationDaylightOnly:h,enabled:_,isAnimating:v},t=0,r=performance.now(),i=r,c=e=>{s.current=e,u.current(e)},b=s=>{let u=o.current??l.current,f=g(e,u,u,n,t,a?{elapsedMs:s-i}:void 0);i=s,t=f.yearDayProgress,o.current=f.dateState,d.current(f.dateState),s-r>=250&&(r=s,c(f.dateState))},x=0,S=e=>{b(e),x=requestAnimationFrame(S)},C=a?void 0:window.setInterval(()=>b(performance.now()),tm);return a&&(x=requestAnimationFrame(S)),()=>{C!==void 0&&window.clearInterval(C),a&&cancelAnimationFrame(x);let e=o.current;e&&e!==s.current&&c(e)}},[y,f,p,m,h,_,v,n,a]),o},rm=new WeakMap,im=(e,t,n,r,i=`shadow-and-color`)=>{let a=()=>n.render(e,r);if(t===void 0)return a(),!0;let o=e.getObjectById(t);if(!o)return!1;let s=rm.get(o);if(!s){let e=new Set;o.traverse(t=>e.add(t)),rm.set(o,e),s=e}if(i===`color-only`){let t=new Set;for(let e=o.parent;e;e=e.parent)t.add(e);let n=[];e.traverse(e=>{e.isMesh&&e.visible&&!s.has(e)&&!t.has(e)&&(n.push(e),e.visible=!1)});try{return a(),!0}finally{for(let e of n)e.visible=!0}}let c=n.renderBufferDirect;n.renderBufferDirect=function(...e){let[t,,,,n]=e;(t!==r||!n.isMesh||s.has(n))&&c.apply(this,e)};try{return a(),!0}finally{n.renderBufferDirect=c}},am=[[0,1],[1,3],[3,2],[2,0],[4,5],[5,7],[7,6],[6,4],[0,4],[1,5],[2,6],[3,7]],om=({min:e,max:t})=>[new G(e.x,e.y,e.z),new G(t.x,e.y,e.z),new G(e.x,t.y,e.z),new G(t.x,t.y,e.z),new G(e.x,e.y,t.z),new G(t.x,e.y,t.z),new G(e.x,t.y,t.z),new G(t.x,t.y,t.z)],sm=e=>[e.coordinateSystem===2001?0:-1,1].flatMap(t=>[-1,1].flatMap(n=>[-1,1].map(r=>new G(r,n,t).unproject(e)))),cm=(e,t,n)=>e.every(e=>e.distanceToPoint(t)>=-n),lm=(e,t,n)=>t.x>=e.min.x-n&&t.x<=e.max.x+n&&t.y>=e.min.y-n&&t.y<=e.max.y+n&&t.z>=e.min.z-n&&t.z<=e.max.z+n,um=(e,t,n)=>{e.some(e=>e.distanceToSquared(t)<=n)||e.push(t)},dm=(e,t,n,r,i,a)=>{let o=t.clone().sub(e);for(let s of n){let n=s.distanceToPoint(e),c=n-s.distanceToPoint(t);if(Math.abs(c)<=2**-52)continue;let l=n/c;if(l<0||l>1)continue;let u=e.clone().addScaledVector(o,l);r(u)&&um(i,u,a)}},fm=(e,t,n=1e-6)=>{if(t.isEmpty())return[];e.updateMatrixWorld(!0);let r=new ue().setFromProjectionMatrix(new W().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),e.coordinateSystem,e.reversedDepth);if(!r.intersectsBox(t))return[];let i=n*n,a=om(t),o=sm(e),s=[];for(let e of a)cm(r.planes,e,n)&&um(s,e,i);for(let e of o)lm(t,e,n)&&um(s,e,i);for(let[e,t]of am)dm(a[e],a[t],r.planes,e=>cm(r.planes,e,n),s,i);let c=[new mt(new G(1,0,0),-t.min.x),new mt(new G(-1,0,0),t.max.x),new mt(new G(0,1,0),-t.min.y),new mt(new G(0,-1,0),t.max.y),new mt(new G(0,0,1),-t.min.z),new mt(new G(0,0,-1),t.max.z)];for(let[e,a]of am)dm(o[e],o[a],c,e=>lm(t,e,n)&&cm(r.planes,e,n),s,i);return s},pm=(e,t)=>{let n=mm(e).map(e=>new ua(e.x,e.y,e.z,1).applyMatrix4(t));if(n.some(e=>e.w<=0))return new ua(0,0,1,1);let r=Math.max(0,(Math.min(...n.map(e=>e.x/e.w))+1)/2),i=Math.max(0,(Math.min(...n.map(e=>e.y/e.w))+1)/2),a=Math.min(1,(Math.max(...n.map(e=>e.x/e.w))+1)/2),o=Math.min(1,(Math.max(...n.map(e=>e.y/e.w))+1)/2);return new ua(r,i,Math.max(0,a-r),Math.max(0,o-i))},mm=e=>[e.min.x,e.max.x].flatMap(t=>[e.min.y,e.max.y].flatMap(n=>[e.min.z,e.max.z].map(e=>new G(t,n,e)))),hm=(e,t,n)=>{let r=t.elements,i=mm(e).map(e=>new ua(e.x,e.y,e.z,1).applyMatrix4(t)),a=Math.min(...i.map(e=>e.w));if(a<=0)return 1/0;let o=0;for(let[e,t]of[[0,n.x],[1,n.y]])for(let n=0;n<3;n+=1){let s=Math.max(...i.map(t=>Math.abs(r[n*4+e]*t.w-(e===0?t.x:t.y)*r[n*4+3])));o+=(t*.5*s/(a*a))**2}return Math.sqrt(o)},gm=(e,t,n,r)=>{if(!(r>0&&Number.isFinite(r))||!(n.x>0&&n.y>0))throw RangeError(`Shadow page projection requires a positive pixel target and viewport`);let i=new W().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),a=new Set;for(let{id:t,bounds:n}of e){if(a.has(t)||n.isEmpty()||![...n.min.toArray(),...n.max.toArray()].every(Number.isFinite))throw RangeError(`Receiver cells require unique IDs and finite, nonempty bounds`);a.add(t)}let o=new ue().setFromProjectionMatrix(i);return e.filter(({bounds:e})=>o.intersectsBox(e)).map(e=>({...e,screenBounds:pm(e.bounds,i),groundTexelTargetMeters:Math.max(1e-9,r/hm(e.bounds,i,n))}))},_m=(e,t,n,r,i)=>e.clone().union(e.clone().translate(t.clone().normalize().multiplyScalar(n))).expandByScalar(2*n*Math.sin(r/2)+i),vm=(e,t)=>e.flatMap(({bounds:e})=>fm(t,e).length>0?mm(e):[]),ym={WEST:`west`,EAST:`east`,SOUTH:`south`,NORTH:`north`},bm=({bounds:e})=>(e.max.x-e.min.x)*(e.max.z-e.min.z),xm=(e,t)=>e.min.z===t.min.z&&e.max.z===t.max.z&&(e.max.x===t.min.x||t.max.x===e.min.x)||e.min.x===t.min.x&&e.max.x===t.max.x&&(e.max.z===t.min.z||t.max.z===e.min.z),Sm=e=>{let t=new Map(e.map(e=>[e.id,e])),n=!0;for(;n;){n=!1;for(let e of t.values()){if(Math.min(e.bounds.max.x-e.bounds.min.x,e.bounds.max.z-e.bounds.min.z)>=e.fragmentMergeWidthMeters)continue;let r=bm(e),i=[...t.values()].filter(t=>t!==e&&(bm(t)>r||bm(t)===r&&t.id<e.id)&&xm(e.bounds,t.bounds)).sort((e,t)=>bm(t)-bm(e)||(e.id<t.id?-1:+(e.id>t.id)))[0];if(i){t.set(i.id,{...i,bounds:i.bounds.clone().union(e.bounds)}),t.delete(e.id),n=!0;break}}}return[...t.values()].map(({id:e,bounds:t})=>({id:e,bounds:t}))},Cm=e=>({west:e.min.x,east:e.max.x,south:e.min.z,north:e.max.z}),wm=(e,t)=>e.west<t.east&&e.east>t.west&&e.south<t.north&&e.north>t.south,Tm=(e,t,n)=>{if(!wm(e,t))return[e];let r=Math.max(e.west,t.west),i=Math.min(e.east,t.east),a=Math.max(e.south,t.south),o=Math.min(e.north,t.north);return[{...e,east:r,side:ym.WEST},{...e,west:i,side:ym.EAST},{west:r,east:i,south:e.south,north:a,side:ym.SOUTH},{west:r,east:i,south:o,north:e.north,side:ym.NORTH}].filter(e=>e.west<e.east&&e.south<e.north).map(({side:t,...r})=>({...r,splitPath:[...e.splitPath,n,t]}))},Em=e=>{let t=new Set;for(let{id:n,bounds:r}of e){if(t.has(n)||r.isEmpty()||![...r.min.toArray(),...r.max.toArray()].every(Number.isFinite))throw RangeError(`Receiver tiles require unique IDs and finite bounds`);t.add(n)}let n=[...e].sort((e,t)=>e.id<t.id?-1:+(e.id>t.id));return n.every(({receiverObjectId:e})=>e!==void 0)?n:Sm(n.flatMap(({id:e,bounds:t},r)=>{let i=Cm(t);return i.west===i.east||i.south===i.north?[]:n.slice(0,r).reduce((e,t)=>e.flatMap(e=>Tm(e,Cm(t.bounds),t.id)),[{...i,splitPath:[]}]).map(r=>{let a=n.reduce((e,t)=>wm(r,Cm(t.bounds))?[Math.min(e[0],t.bounds.min.y),Math.max(e[1],t.bounds.max.y)]:e,[t.min.y,t.max.y]);return{fragmentMergeWidthMeters:r.splitPath.length===0?0:Math.max(.1,.01*Math.min(i.east-i.west,i.north-i.south)),id:r.splitPath.length===0?e:JSON.stringify([e,...r.splitPath]),bounds:new yn(new G(r.west,a[0],r.south),new G(r.east,a[1],r.north))}})}))},eh=(e,t=16)=>{if(!Number.isInteger(t)||t<=0||e.length===0)return[];let n=e.reduce((e,t)=>e.union(t.bounds),new yn).getCenter(new G),r=new Set(e.map(({id:e})=>e)),i=new Map;for(let t of e){let e=t.bounds.max.x-t.bounds.min.x;if(!(e>0&&Number.isFinite(e)))continue;let n=Math.round(t.bounds.min.x/e),a=Math.round(t.bounds.min.z/e);for(let o=-1;o<=1;o+=1)for(let s=-1;s<=1;s+=1){let c=`${e}:${n+o}:${a+s}`;r.has(c)||i.has(c)||i.set(c,{id:c,bounds:t.bounds.clone().translate(new G(o*e,0,s*e))})}}let a=Array.from({length:8},()=>[]);for(let e of i.values()){let t=e.bounds.getCenter(new G).sub(n);a[(Math.round(Math.atan2(t.z,t.x)/(Math.PI/4))+8)%8].push(e)}for(let e of a)e.sort((e,t)=>e.bounds.distanceToPoint(n)-t.bounds.distanceToPoint(n)||e.id.localeCompare(t.id));let o=[];for(let e=0;o.length<t;e+=1){let n=a.flatMap(t=>t[e]?[t[e]]:[]);if(n.length===0)break;o.push(...n.slice(0,t-o.length))}return o},th=(e,t)=>{let n=e.getCenter(new G),r=null,i=1/0;for(let e of t){let t=e.receiverBounds.distanceToPoint(n);t<i&&Number.isInteger(e.terrainLevel)&&(i=t,r=e.terrainLevel)}return r},nh=(()=>{let e=new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),t=new Float32Array([0,0,2,0,0,2]),n=new Tr;return n.setAttribute(`position`,new pi(e,3)),n.setAttribute(`uv`,new pi(t,2)),n})(),rh=class e{static get fullscreenGeometry(){return nh}constructor(e=`Pass`,t=new or,n=new F){this.name=e,this.renderer=null,this.scene=t,this.camera=n,this.screen=null,this.rtt=!0,this.needsSwap=!0,this.needsDepthBlit=!1,this.needsDepthTexture=!1,this.enabled=!0}get renderToScreen(){return!this.rtt}set renderToScreen(e){if(this.rtt===e){let t=this.fullscreenMaterial;t!==null&&(t.needsUpdate=!0),this.rtt=!e}}set mainScene(e){}set mainCamera(e){}setRenderer(e){this.renderer=e}isEnabled(){return this.enabled}setEnabled(e){this.enabled=e}get fullscreenMaterial(){return this.screen===null?null:this.screen.material}set fullscreenMaterial(t){let n=this.screen;n===null?(n=new dt(e.fullscreenGeometry,t),n.frustumCulled=!1,this.scene===null&&(this.scene=new or),this.scene.add(n),this.screen=n):n.material=t}getFullscreenMaterial(){return this.fullscreenMaterial}setFullscreenMaterial(e){this.fullscreenMaterial=e}getDepthTexture(){return null}setDepthTexture(e,t=oa){}render(e,t,n,r,i){throw Error(`Render method not implemented!`)}setSize(e,t){}initialize(e,t,n){}dispose(){for(let t of Object.keys(this)){let n=this[t];(n instanceof xa||n instanceof u||n instanceof fn||n instanceof e)&&this[t].dispose()}this.fullscreenMaterial!==null&&this.fullscreenMaterial.dispose()}},ih={NONE:0,DEPTH:1,CONVOLUTION:2},ah={SKIP:9,SET:30,ADD:0,ALPHA:1,AVERAGE:2,COLOR:3,COLOR_BURN:4,COLOR_DODGE:5,DARKEN:6,DIFFERENCE:7,DIVIDE:8,DST:9,EXCLUSION:10,HARD_LIGHT:11,HARD_MIX:12,HUE:13,INVERT:14,INVERT_RGB:15,LIGHTEN:16,LINEAR_BURN:17,LINEAR_DODGE:18,LINEAR_LIGHT:19,LUMINOSITY:20,MULTIPLY:21,NEGATION:22,NORMAL:23,OVERLAY:24,PIN_LIGHT:25,REFLECT:26,SATURATION:27,SCREEN:28,SOFT_LIGHT:29,SRC:30,SUBTRACT:31,VIVID_LIGHT:32},oh=new Map([[ah.ADD,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[ah.ALPHA,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,src.a*opacity);}`],[ah.AVERAGE,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=(dst.rgb+src.rgb)*0.5;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[ah.COLOR,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.xy,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[ah.COLOR_BURN,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=mix(step(0.0,b)*(1.0-min(vec3(1.0),(1.0-a)/max(b,1e-9))),vec3(1.0),step(1.0,a));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[ah.COLOR_DODGE,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=step(0.0,a)*mix(min(vec3(1.0),a/max(1.0-b,1e-9)),vec3(1.0),step(1.0,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[ah.DARKEN,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[ah.DIFFERENCE,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=abs(dst.rgb-src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[ah.DIVIDE,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb/max(src.rgb,1e-9);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[ah.DST,null],[ah.EXCLUSION,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-2.0*dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[ah.HARD_LIGHT,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb,1.0);vec3 b=min(src.rgb,1.0);vec3 c=mix(2.0*a*b,1.0-2.0*(1.0-a)*(1.0-b),step(0.5,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[ah.HARD_MIX,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=step(1.0,dst.rgb+src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[ah.HUE,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.x,a.yz));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[ah.INVERT,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[ah.INVERT_RGB,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=src.rgb*max(1.0-dst.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[ah.LIGHTEN,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[ah.LINEAR_BURN,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[ah.LINEAR_DODGE,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb+src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[ah.LINEAR_LIGHT,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(2.0*src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[ah.LUMINOSITY,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.xy,b.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[ah.MULTIPLY,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[ah.NEGATION,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-abs(1.0-dst.rgb-src.rgb),0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[ah.NORMAL,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,opacity);}`],[ah.OVERLAY,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=2.0*src.rgb*dst.rgb;vec3 b=1.0-2.0*(1.0-src.rgb)*(1.0-dst.rgb);vec3 c=mix(a,b,step(0.5,dst.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[ah.PIN_LIGHT,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 c=mix(mix(src2,dst.rgb,step(0.5*dst.rgb,src.rgb)),max(src2-1.0,vec3(0.0)),step(dst.rgb,src2-1.0));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[ah.REFLECT,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb*dst.rgb/max(1.0-src.rgb,1e-9),1.0);vec3 c=mix(a,src.rgb,step(1.0,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[ah.SATURATION,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.x,b.y,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[ah.SCREEN,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-min(dst.rgb*src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[ah.SOFT_LIGHT,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 d=dst.rgb+(src2-1.0);vec3 w=step(0.5,src.rgb);vec3 a=dst.rgb-(1.0-src2)*dst.rgb*(1.0-dst.rgb);vec3 b=mix(d*(sqrt(dst.rgb)-dst.rgb),d*dst.rgb*((16.0*dst.rgb-12.0)*dst.rgb+3.0),w*(1.0-step(0.25,dst.rgb)));vec3 c=mix(a,b,w);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[ah.SRC,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return src;}`],[ah.SUBTRACT,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[ah.VIVID_LIGHT,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=mix(max(1.0-min((1.0-dst.rgb)/(2.0*src.rgb),1.0),0.0),min(dst.rgb/(2.0*(1.0-src.rgb)),1.0),step(0.5,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`]]),sh=class extends ma{constructor(e,t=1){super(),this._blendFunction=e,this.opacity=new K(t)}getOpacity(){return this.opacity.value}setOpacity(e){this.opacity.value=e}get blendFunction(){return this._blendFunction}set blendFunction(e){this._blendFunction=e,this.dispatchEvent({type:`change`})}getBlendFunction(){return this.blendFunction}setBlendFunction(e){this.blendFunction=e}getShaderCode(){return oh.get(this.blendFunction)}},ch=class extends ma{constructor(e,t,{attributes:n=ih.NONE,blendFunction:r=ah.NORMAL,defines:i=new Map,uniforms:a=new Map,extensions:o=null,vertexShader:s=null}={}){super(),this.name=e,this.renderer=null,this.attributes=n,this.fragmentShader=t,this.vertexShader=s,this.defines=i,this.uniforms=a,this.extensions=o,this.blendMode=new sh(r),this.blendMode.addEventListener(`change`,e=>this.setChanged()),this._inputColorSpace=ye,this._outputColorSpace=``}get inputColorSpace(){return this._inputColorSpace}set inputColorSpace(e){this._inputColorSpace=e,this.setChanged()}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e,this.setChanged()}set mainScene(e){}set mainCamera(e){}getName(){return this.name}setRenderer(e){this.renderer=e}getDefines(){return this.defines}getUniforms(){return this.uniforms}getExtensions(){return this.extensions}getBlendMode(){return this.blendMode}getAttributes(){return this.attributes}setAttributes(e){this.attributes=e,this.setChanged()}getFragmentShader(){return this.fragmentShader}setFragmentShader(e){this.fragmentShader=e,this.setChanged()}getVertexShader(){return this.vertexShader}setVertexShader(e){this.vertexShader=e,this.setChanged()}setChanged(){this.dispatchEvent({type:`change`})}setDepthTexture(e,t=oa){}update(e,t,n){}setSize(e,t){}initialize(e,t,n){}dispose(){for(let e of Object.keys(this)){let t=this[e];(t instanceof xa||t instanceof u||t instanceof fn||t instanceof rh)&&this[e].dispose()}}};new Float32Array([0,0]),new Float32Array([0,1,1]),new Float32Array([0,1,1,2]),new Float32Array([0,1,2,2,3]),new Float32Array([0,1,2,3,4,4,5]),new Float32Array([0,1,2,3,4,5,7,8,9,10]),Number(`186`.replace(/\D+/g,``));var lh=255/256;new Float32Array([lh/256**3,lh/256**2,lh/256,lh]),new Float32Array([lh,lh/256,lh/256**2,1/256**3]),new Float32Array([0,0,0]),new Float32Array([1,0,0]),new Float32Array([1,1,0]),new Float32Array([1,1,1]),new Float32Array([0,0,0]),new Float32Array([1,0,0]),new Float32Array([1,0,1]),new Float32Array([1,1,1]),new Float32Array([0,0,0]),new Float32Array([0,0,1]),new Float32Array([1,0,1]),new Float32Array([1,1,1]),new Float32Array([0,0,0]),new Float32Array([0,1,0]),new Float32Array([1,1,0]),new Float32Array([1,1,1]),new Float32Array([0,0,0]),new Float32Array([0,1,0]),new Float32Array([0,1,1]),new Float32Array([1,1,1]),new Float32Array([0,0,0]),new Float32Array([0,0,1]),new Float32Array([0,1,1]),new Float32Array([1,1,1]),new Float32Array([0,-.25,.25,-.125,.125,-.375,.375]),new Float32Array([0,0]),new Float32Array([.25,-.25]),new Float32Array([-.25,.25]),new Float32Array([.125,-.125]),new Float32Array([-.125,.125]),new Uint8Array([0,0]),new Uint8Array([3,0]),new Uint8Array([0,3]),new Uint8Array([3,3]),new Uint8Array([1,0]),new Uint8Array([4,0]),new Uint8Array([1,3]),new Uint8Array([4,3]),new Uint8Array([0,1]),new Uint8Array([3,1]),new Uint8Array([0,4]),new Uint8Array([3,4]),new Uint8Array([1,1]),new Uint8Array([4,1]),new Uint8Array([1,4]),new Uint8Array([4,4]),new Uint8Array([0,0]),new Uint8Array([1,0]),new Uint8Array([0,2]),new Uint8Array([1,2]),new Uint8Array([2,0]),new Uint8Array([3,0]),new Uint8Array([2,2]),new Uint8Array([3,2]),new Uint8Array([0,1]),new Uint8Array([1,1]),new Uint8Array([0,3]),new Uint8Array([1,3]),new Uint8Array([2,1]),new Uint8Array([3,1]),new Uint8Array([2,3]),new Uint8Array([3,3]),dh(0,0,0,0),new Float32Array([0,0,0,0]),dh(0,0,0,1),new Float32Array([0,0,0,1]),dh(0,0,1,0),new Float32Array([0,0,1,0]),dh(0,0,1,1),new Float32Array([0,0,1,1]),dh(0,1,0,0),new Float32Array([0,1,0,0]),dh(0,1,0,1),new Float32Array([0,1,0,1]),dh(0,1,1,0),new Float32Array([0,1,1,0]),dh(0,1,1,1),new Float32Array([0,1,1,1]),dh(1,0,0,0),new Float32Array([1,0,0,0]),dh(1,0,0,1),new Float32Array([1,0,0,1]),dh(1,0,1,0),new Float32Array([1,0,1,0]),dh(1,0,1,1),new Float32Array([1,0,1,1]),dh(1,1,0,0),new Float32Array([1,1,0,0]),dh(1,1,0,1),new Float32Array([1,1,0,1]),dh(1,1,1,0),new Float32Array([1,1,1,0]),dh(1,1,1,1),new Float32Array([1,1,1,1]);function uh(e,t,n){return e+(t-e)*n}function dh(e,t,n,r){return uh(uh(e,t,.75),uh(n,r,.75),.875)}var fh=`Invariant failed`;function ph(e,t){if(!e)throw Error(fh)}var mh=new G;function hh(e,t,n=new G,r){let{x:i,y:a,z:o}=e,s=t.x,c=t.y,l=t.z,u=i*i*s,d=a*a*c,f=o*o*l,p=u+d+f,m=Math.sqrt(1/p);if(!Number.isFinite(m))return;let h=mh.copy(e).multiplyScalar(m);if(p<(r?.centerTolerance??.1))return n.copy(h);let g=h.multiply(t).multiplyScalar(2),_=(1-m)*e.length()/(g.length()/2),v=0,y,b,x,S;do{_-=v,y=1/(1+_*s),b=1/(1+_*c),x=1/(1+_*l);let e=y*y,t=b*b,n=x*x,r=e*y,i=t*b,a=n*x;S=u*e+d*t+f*n-1,v=S/((u*r*s+d*i*c+f*a*l)*-2)}while(Math.abs(S)>1e-12);return n.set(i*y,a*b,o*x)}var gh=new G,_h=new G,vh=new G,yh=class{constructor(e,t,n){this.radii=new G(e,t,n)}get minimumRadius(){return Math.min(this.radii.x,this.radii.y,this.radii.z)}get maximumRadius(){return Math.max(this.radii.x,this.radii.y,this.radii.z)}get flattening(){return 1-this.minimumRadius/this.maximumRadius}get eccentricity(){return Math.sqrt(this.eccentricitySquared)}get eccentricitySquared(){let e=this.maximumRadius**2;return(e-this.minimumRadius**2)/e}reciprocalRadii(e=new G){let{x:t,y:n,z:r}=this.radii;return e.set(1/t,1/n,1/r)}reciprocalRadiiSquared(e=new G){let{x:t,y:n,z:r}=this.radii;return e.set(1/t**2,1/n**2,1/r**2)}projectOnSurface(e,t=new G,n){return hh(e,this.reciprocalRadiiSquared(),t,n)}getSurfaceNormal(e,t=new G){return t.multiplyVectors(this.reciprocalRadiiSquared(gh),e).normalize()}getEastNorthUpVectors(e,t=new G,n=new G,r=new G){this.getSurfaceNormal(e,r),t.set(-e.y,e.x,0).normalize(),n.crossVectors(r,t).normalize()}getEastNorthUpFrame(e,t=new W){let n=gh,r=_h,i=vh;return this.getEastNorthUpVectors(e,n,r,i),t.makeBasis(n,r,i).setPosition(e)}getNorthUpEastFrame(e,t=new W){let n=gh,r=_h,i=vh;return this.getEastNorthUpVectors(e,n,r,i),t.makeBasis(r,i,n).setPosition(e)}getIntersection(e,t=new G){let n=this.reciprocalRadii(gh),r=_h.copy(n).multiply(e.origin),i=vh.copy(n).multiply(e.direction),a=r.lengthSq(),o=i.lengthSq(),s=r.dot(i),c=s**2-o*(a-1);if(a===1)return t.copy(e.origin);if(a>1){if(s>=0||c<0)return;let n=Math.sqrt(c),r=(-s-n)/o,i=(-s+n)/o;return e.at(Math.min(r,i),t)}if(a<1){let n=s**2-o*(a-1),r=Math.sqrt(n),i=(-s+r)/o;return e.at(i,t)}if(s<0)return e.at(-s/o,t)}getOsculatingSphereCenter(e,t,n=new G){ph(this.radii.x===this.radii.y);let r=this.radii.x**2,i=this.radii.z**2,a=gh.set(e.x/r,e.y/r,e.z/i).normalize();return n.copy(a.multiplyScalar(-t).add(e))}getNormalAtHorizon(e,t,n=new G){ph(this.radii.x===this.radii.y);let r=this.radii.x**2,i=this.radii.z**2,a=e,o=t,s=(a.x*o.x+a.y*o.y)/r+a.z*o.z/i;s/=(a.x**2+a.y**2)/r+a.z**2/i;let c=gh.copy(o).multiplyScalar(-s).add(e);return n.set(c.x/r,c.y/r,c.z/i).normalize()}};yh.WGS84=new yh(6378137,6378137,6356752.314245179);var bh=yh,xh=new G,Sh=new G,Ch=class e{constructor(e=0,t=0,n=0){this.longitude=e,this.latitude=t,this.height=n}set(e,t,n){return this.longitude=e,this.latitude=t,n!=null&&(this.height=n),this}clone(){return new e(this.longitude,this.latitude,this.height)}copy(e){return this.longitude=e.longitude,this.latitude=e.latitude,this.height=e.height,this}equals(e){return e.longitude===this.longitude&&e.latitude===this.latitude&&e.height===this.height}setLongitude(e){return this.longitude=e,this}setLatitude(e){return this.latitude=e,this}setHeight(e){return this.height=e,this}normalize(){return this.longitude<e.MIN_LONGITUDE&&(this.longitude+=Math.PI*2),this}setFromECEF(e,t){let n=(t?.ellipsoid??bh.WGS84).reciprocalRadiiSquared(xh),r=hh(e,n,Sh,t);if(r==null)throw Error(`Could not project position to ellipsoid surface: ${e.toArray()}`);let i=xh.multiplyVectors(r,n).normalize();this.longitude=Math.atan2(i.y,i.x),this.latitude=Math.asin(i.z);let a=xh.subVectors(e,r);return this.height=Math.sign(a.dot(e))*a.length(),this}toECEF(e=new G,t){let n=t?.ellipsoid??bh.WGS84,r=xh.multiplyVectors(n.radii,n.radii),i=Math.cos(this.latitude),a=Sh.set(i*Math.cos(this.longitude),i*Math.sin(this.longitude),Math.sin(this.latitude)).normalize();return e.multiplyVectors(r,a),e.divideScalar(Math.sqrt(a.dot(e))).add(a.multiplyScalar(this.height))}fromArray(e,t=0){return this.longitude=e[t],this.latitude=e[t+1],this.height=e[t+2],this}toArray(e=[],t=0){return e[t]=this.longitude,e[t+1]=this.latitude,e[t+2]=this.height,e}*[Symbol.iterator](){yield this.longitude,yield this.latitude,yield this.height}};Ch.MIN_LONGITUDE=-Math.PI,Ch.MAX_LONGITUDE=Math.PI,Ch.MIN_LATITUDE=-Math.PI/2,Ch.MAX_LATITUDE=Math.PI/2;var wh=Ch,Th=class extends wa{load(e,t,n,r){let i=new tt(this.manager);i.setResponseType(`arraybuffer`),i.setRequestHeader(this.requestHeader),i.setPath(this.path),i.setWithCredentials(this.withCredentials),i.load(e,n=>{ph(n instanceof ArrayBuffer);try{t(n)}catch(t){r==null?console.error(t):r(t),this.manager.itemError(e)}},n,r)}},Eh=`This is not an object`,eg=`This is not a Float16Array object`,tg=`This constructor is not a subclass of Float16Array`,ng=`The constructor property value is not an object`,rg=`Species constructor didn't return TypedArray object`,ig=`Derived constructor created TypedArray object which was too small length`,ag=`Attempting to access detached ArrayBuffer`,og=`Cannot convert undefined or null to object`,sg=`Cannot mix BigInt and other types, use explicit conversions`,cg=`@@iterator property is not callable`,lg=`Reduce of empty array with no initial value`,ug=`The comparison function must be either a function or undefined`,dg=`Offset is out of bounds`;function fg(e){return(t,...n)=>mg(e,t,n)}function pg(e,t){return fg(vg(e,t).get)}var{apply:mg,construct:hg,defineProperty:gg,get:_g,getOwnPropertyDescriptor:vg,getPrototypeOf:yg,has:bg,ownKeys:xg,set:Sg,setPrototypeOf:Cg}=Reflect,wg=Proxy,{EPSILON:Tg,MAX_SAFE_INTEGER:Eg,isFinite:e_,isNaN:t_}=Number,{iterator:n_,species:r_,toStringTag:i_,for:a_}=Symbol,o_=Object,{create:s_,defineProperty:c_,freeze:l_,is:u_}=o_,d_=o_.prototype,f_=d_.__lookupGetter__?fg(d_.__lookupGetter__):(e,t)=>{if(e==null)throw a0(og);let n=o_(e);do{let e=vg(n,t);if(e!==void 0)return p_(e,`get`)?e.get:void 0}while((n=yg(n))!==null)},p_=o_.hasOwn||fg(d_.hasOwnProperty),m_=Array,h_=m_.isArray,g_=m_.prototype,__=fg(g_.join),v_=fg(g_.push),y_=fg(g_.toLocaleString),b_=g_[n_],x_=fg(b_),{abs:S_,trunc:C_}=Math,w_=ArrayBuffer,T_=w_.isView,E_=w_.prototype,e1=fg(E_.slice),t1=pg(E_,`byteLength`),n1=typeof SharedArrayBuffer<`u`?SharedArrayBuffer:null,r1=n1&&pg(n1.prototype,`byteLength`),i1=yg(Uint8Array),a1=i1.from,o1=i1.prototype,s1=o1[n_],c1=fg(o1.keys),l1=fg(o1.values),u1=fg(o1.entries),d1=fg(o1.set),f1=fg(o1.reverse),p1=fg(o1.fill),m1=fg(o1.copyWithin),h1=fg(o1.sort),g1=fg(o1.slice),_1=fg(o1.subarray),v1=pg(o1,`buffer`),y1=pg(o1,`byteOffset`),b1=pg(o1,`length`),x1=pg(o1,i_),S1=Uint8Array,C1=Uint16Array,w1=(...e)=>mg(a1,C1,e),T1=Uint32Array,E1=Float32Array,e0=yg([][n_]()),t0=fg(e0.next),n0=fg((function*(){})().next),r0=yg(e0),i0=fg(DataView.prototype.getUint16),a0=TypeError,o0=RangeError,s0=WeakSet,c0=s0.prototype,l0=fg(c0.add),u0=fg(c0.has),d0=WeakMap,f0=d0.prototype,p0=fg(f0.get),m0=fg(f0.has),h0=fg(f0.set),g0=new d0,_0=s_(null,{next:{value:function(){return t0(p0(g0,this))}},[n_]:{value:function(){return this}}});function v0(e){if(e[n_]===b_&&e0.next===t0)return e;let t=s_(_0);return h0(g0,t,x_(e)),t}var y0=new d0,b0=s_(r0,{next:{value:function(){return n0(p0(y0,this))},writable:!0,configurable:!0}});for(let e of xg(e0))e!==`next`&&c_(b0,e,vg(e0,e));function x0(e){let t=s_(b0);return h0(y0,t,e),t}function S0(e){return typeof e==`object`&&!!e||typeof e==`function`}function C0(e){return typeof e==`object`&&!!e}function w0(e){return x1(e)!==void 0}function T0(e){let t=x1(e);return t===`BigInt64Array`||t===`BigUint64Array`}function E0(e){if(n1===null)return!1;try{return r1(e),!0}catch{return!1}}function ev(e){return function(e){try{return!h_(e)&&(t1(e),!0)}catch{return!1}}(e)||E0(e)}function tv(e){return h_(e)?e[n_]===b_&&e0.next===t0:!1}function nv(e){return w0(e)?e[n_]===s1&&e0.next===t0:!1}function rv(e){if(typeof e!=`string`)return!1;let t=+e;return e!==t+``||!e_(t)?!1:t===C_(t)}var iv=a_(`__Float16Array__`);function av(e){if(!C0(e))return!1;let t=yg(e);if(!C0(t))return!1;let n=t.constructor;if(n===void 0)return!1;if(!S0(n))throw a0(ng);return bg(n,iv)}var ov=1/Tg,sv=6103515625e-14,cv=65504,lv=.0009765625,uv=lv*sv,dv=lv*ov;function fv(e){let t=+e;if(!e_(t)||t===0)return t;let n=t>0?1:-1,r=S_(t);if(r<sv)return n*(r/uv+ov-ov)*uv;let i=(1+dv)*r,a=i-(i-r);return a>cv||t_(a)?1/0*n:n*a}var pv=new w_(4),mv=new E1(pv),hv=new T1(pv),gv=new C1(512),_v=new S1(512);for(let e=0;e<256;++e){let t=e-127;t<-24?(gv[e]=0,gv[e|256]=32768,_v[e]=24,_v[e|256]=24):t<-14?(gv[e]=1024>>-t-14,gv[e|256]=1024>>-t-14|32768,_v[e]=-t-1,_v[e|256]=-t-1):t<=15?(gv[e]=t+15<<10,gv[e|256]=t+15<<10|32768,_v[e]=13,_v[e|256]=13):t<128?(gv[e]=31744,gv[e|256]=64512,_v[e]=24,_v[e|256]=24):(gv[e]=31744,gv[e|256]=64512,_v[e]=13,_v[e|256]=13)}function vv(e){mv[0]=fv(e);let t=hv[0],n=t>>23&511;return gv[n]+((t&8388607)>>_v[n])}var yv=new T1(2048);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,yv[e]=t|n}for(let e=1024;e<2048;++e)yv[e]=939524096+(e-1024<<13);var bv=new T1(64);for(let e=1;e<31;++e)bv[e]=e<<23;bv[31]=0x47800000,bv[32]=0x80000000;for(let e=33;e<63;++e)bv[e]=0x80000000+(e-32<<23);bv[63]=0xc7800000;var xv=new C1(64);for(let e=1;e<64;++e)e!==32&&(xv[e]=1024);function Sv(e){let t=e>>10;return hv[0]=yv[xv[t]+(e&1023)]+bv[t],mv[0]}function Cv(e){let t=+e;return t_(t)||t===0?0:C_(t)}function wv(e){let t=Cv(e);return t<0?0:t<Eg?t:Eg}function Tv(e,t){if(!S0(e))throw a0(Eh);let n=e.constructor;if(n===void 0)return t;if(!S0(n))throw a0(ng);return n[r_]??t}function Ev(e){if(E0(e))return!1;try{return e1(e,0,0),!1}catch{}return!0}function ey(e,t){let n=t_(e),r=t_(t);if(n&&r)return 0;if(n)return 1;if(r||e<t)return-1;if(e>t)return 1;if(e===0&&t===0){let n=u_(e,0),r=u_(t,0);if(!n&&r)return-1;if(n&&!r)return 1}return 0}var ty=2,ny=new d0;function ry(e){return m0(ny,e)||!T_(e)&&av(e)}function iy(e){if(!ry(e))throw a0(eg)}function ay(e,t){let n=ry(e),r=w0(e);if(!n&&!r)throw a0(rg);if(typeof t==`number`&&b1(n?$(e):e)<t)throw a0(ig);if(T0(e))throw a0(sg)}function $(e){let t=p0(ny,e);if(t!==void 0){if(Ev(v1(t)))throw a0(ag);return t}let n=e.buffer;if(Ev(n))throw a0(ag);return p0(ny,hg(ly,[n,e.byteOffset,e.length],e.constructor))}function oy(e){let t=b1(e),n=[];for(let r=0;r<t;++r)n[r]=Sv(e[r]);return n}var sy=new s0;for(let e of xg(o1)){if(e===i_)continue;let t=vg(o1,e);p_(t,`get`)&&typeof t.get==`function`&&l0(sy,t.get)}var cy=l_({get(e,t,n){return rv(t)&&p_(e,t)?Sv(_g(e,t)):u0(sy,f_(e,t))?_g(e,t):_g(e,t,n)},set(e,t,n,r){return rv(t)&&p_(e,t)?Sg(e,t,vv(n)):Sg(e,t,n,r)},getOwnPropertyDescriptor(e,t){if(rv(t)&&p_(e,t)){let n=vg(e,t);return n.value=Sv(n.value),n}return vg(e,t)},defineProperty(e,t,n){return rv(t)&&p_(e,t)&&p_(n,`value`)&&(n.value=vv(n.value)),gg(e,t,n)}}),ly=class e{constructor(e,t,n){let r;if(ry(e))r=hg(C1,[$(e)],new.target);else if(S0(e)&&!ev(e)){let t,n;if(w0(e)){if(t=e,n=b1(e),Ev(v1(e)))throw a0(ag);if(T0(e))throw a0(sg);r=hg(C1,[new w_(n*ty)],new.target)}else{let i=e[n_];if(i!=null&&typeof i!=`function`)throw a0(cg);i==null?(t=e,n=wv(t.length)):tv(e)?(t=e,n=e.length):(t=[...e],n=t.length),r=hg(C1,[n],new.target)}for(let e=0;e<n;++e)r[e]=vv(t[e])}else r=hg(C1,arguments,new.target);let i=new wg(r,cy);return h0(ny,i,r),i}static from(t,...n){let r=this;if(!bg(r,iv))throw a0(tg);if(r===e){if(ry(t)&&n.length===0){let n=$(t),r=new C1(v1(n),y1(n),b1(n));return new e(v1(g1(r)))}if(n.length===0)return new e(v1(w1(t,vv)));let r=n[0],i=n[1];return new e(v1(w1(t,function(e,...t){return vv(mg(r,this,[e,...v0(t)]))},i)))}let i,a,o=t[n_];if(o!=null&&typeof o!=`function`)throw a0(cg);if(o!=null)tv(t)?(i=t,a=t.length):nv(t)?(i=t,a=b1(t)):(i=[...t],a=i.length);else{if(t==null)throw a0(og);i=o_(t),a=wv(i.length)}let s=new r(a);if(n.length===0)for(let e=0;e<a;++e)s[e]=i[e];else{let e=n[0],t=n[1];for(let n=0;n<a;++n)s[n]=mg(e,t,[i[n],n])}return s}static of(...t){let n=this;if(!bg(n,iv))throw a0(tg);let r=t.length;if(n===e){let n=new e(r),i=$(n);for(let e=0;e<r;++e)i[e]=vv(t[e]);return n}let i=new n(r);for(let e=0;e<r;++e)i[e]=t[e];return i}keys(){return iy(this),c1($(this))}values(){iy(this);let e=$(this);return x0((function*(){for(let t of l1(e))yield Sv(t)})())}entries(){iy(this);let e=$(this);return x0((function*(){for(let[t,n]of u1(e))yield[t,Sv(n)]})())}at(e){iy(this);let t=$(this),n=b1(t),r=Cv(e),i=r>=0?r:n+r;if(!(i<0||i>=n))return Sv(t[i])}with(t,n){iy(this);let r=$(this),i=b1(r),a=Cv(t),o=a>=0?a:i+a,s=+n;if(o<0||o>=i)throw o0(dg);let c=new C1(v1(r),y1(r),b1(r)),l=new e(v1(g1(c))),u=$(l);return u[o]=vv(s),l}map(t,...n){iy(this);let r=$(this),i=b1(r),a=n[0],o=Tv(r,e);if(o===e){let n=new e(i),o=$(n);for(let e=0;e<i;++e){let n=Sv(r[e]);o[e]=vv(mg(t,a,[n,e,this]))}return n}let s=new o(i);ay(s,i);for(let e=0;e<i;++e){let n=Sv(r[e]);s[e]=mg(t,a,[n,e,this])}return s}filter(t,...n){iy(this);let r=$(this),i=b1(r),a=n[0],o=[];for(let e=0;e<i;++e){let n=Sv(r[e]);mg(t,a,[n,e,this])&&v_(o,n)}let s=new(Tv(r,e))(o);return ay(s),s}reduce(e,...t){iy(this);let n=$(this),r=b1(n),i,a;if(r===0&&t.length===0)throw a0(lg);t.length===0?(i=Sv(n[0]),a=1):(i=t[0],a=0);for(let t=a;t<r;++t)i=e(i,Sv(n[t]),t,this);return i}reduceRight(e,...t){iy(this);let n=$(this),r=b1(n),i,a;if(r===0&&t.length===0)throw a0(lg);t.length===0?(i=Sv(n[r-1]),a=r-2):(i=t[0],a=r-1);for(let t=a;t>=0;--t)i=e(i,Sv(n[t]),t,this);return i}forEach(e,...t){iy(this);let n=$(this),r=b1(n),i=t[0];for(let t=0;t<r;++t)mg(e,i,[Sv(n[t]),t,this])}find(e,...t){iy(this);let n=$(this),r=b1(n),i=t[0];for(let t=0;t<r;++t){let r=Sv(n[t]);if(mg(e,i,[r,t,this]))return r}}findIndex(e,...t){iy(this);let n=$(this),r=b1(n),i=t[0];for(let t=0;t<r;++t)if(mg(e,i,[Sv(n[t]),t,this]))return t;return-1}findLast(e,...t){iy(this);let n=$(this),r=b1(n),i=t[0];for(let t=r-1;t>=0;--t){let r=Sv(n[t]);if(mg(e,i,[r,t,this]))return r}}findLastIndex(e,...t){iy(this);let n=$(this),r=b1(n),i=t[0];for(let t=r-1;t>=0;--t)if(mg(e,i,[Sv(n[t]),t,this]))return t;return-1}every(e,...t){iy(this);let n=$(this),r=b1(n),i=t[0];for(let t=0;t<r;++t)if(!mg(e,i,[Sv(n[t]),t,this]))return!1;return!0}some(e,...t){iy(this);let n=$(this),r=b1(n),i=t[0];for(let t=0;t<r;++t)if(mg(e,i,[Sv(n[t]),t,this]))return!0;return!1}set(e,...t){iy(this);let n=$(this),r=Cv(t[0]);if(r<0)throw o0(dg);if(e==null)throw a0(og);if(T0(e))throw a0(sg);if(ry(e))return d1($(this),$(e),r);if(w0(e)&&Ev(v1(e)))throw a0(ag);let i=b1(n),a=o_(e),o=wv(a.length);if(r===1/0||o+r>i)throw o0(dg);for(let e=0;e<o;++e)n[e+r]=vv(a[e])}reverse(){return iy(this),f1($(this)),this}toReversed(){iy(this);let t=$(this),n=new C1(v1(t),y1(t),b1(t)),r=new e(v1(g1(n)));return f1($(r)),r}fill(e,...t){return iy(this),p1($(this),vv(e),...v0(t)),this}copyWithin(e,t,...n){return iy(this),m1($(this),e,t,...v0(n)),this}sort(e){iy(this);let t=$(this),n=e===void 0?ey:e;return h1(t,(e,t)=>n(Sv(e),Sv(t))),this}toSorted(t){iy(this);let n=$(this);if(t!==void 0&&typeof t!=`function`)throw new a0(ug);let r=t===void 0?ey:t,i=new C1(v1(n),y1(n),b1(n)),a=new e(v1(g1(i)));return h1($(a),(e,t)=>r(Sv(e),Sv(t))),a}slice(t,n){iy(this);let r=$(this),i=Tv(r,e);if(i===e){let i=new C1(v1(r),y1(r),b1(r));return new e(v1(g1(i,t,n)))}let a=b1(r),o=Cv(t),s=n===void 0?a:Cv(n),c,l;c=o===-1/0?0:o<0?a+o>0?a+o:0:a<o?a:o,l=s===-1/0?0:s<0?a+s>0?a+s:0:a<s?a:s;let u=l-c>0?l-c:0,d=new i(u);if(ay(d,u),u===0)return d;if(Ev(v1(r)))throw a0(ag);let f=0;for(;c<l;)d[f]=Sv(r[c]),++c,++f;return d}subarray(t,n){iy(this);let r=$(this),i=Tv(r,e),a=_1(new C1(v1(r),y1(r),b1(r)),t,n),o=new i(v1(a),y1(a),b1(a));return ay(o),o}indexOf(e,...t){iy(this);let n=$(this),r=b1(n),i=Cv(t[0]);if(i===1/0)return-1;i<0&&(i+=r)<0&&(i=0);for(let t=i;t<r;++t)if(p_(n,t)&&Sv(n[t])===e)return t;return-1}lastIndexOf(e,...t){iy(this);let n=$(this),r=b1(n),i=t.length>=1?Cv(t[0]):r-1;if(i===-1/0)return-1;i>=0?i=i<r-1?i:r-1:i+=r;for(let t=i;t>=0;--t)if(p_(n,t)&&Sv(n[t])===e)return t;return-1}includes(e,...t){iy(this);let n=$(this),r=b1(n),i=Cv(t[0]);if(i===1/0)return!1;i<0&&(i+=r)<0&&(i=0);let a=t_(e);for(let t=i;t<r;++t){let r=Sv(n[t]);if(a&&t_(r)||r===e)return!0}return!1}join(e){return iy(this),__(oy($(this)),e)}toLocaleString(...e){return iy(this),y_(oy($(this)),...v0(e))}get[i_](){if(ry(this))return`Float16Array`}};c_(ly,`BYTES_PER_ELEMENT`,{value:ty}),c_(ly,iv,{}),Cg(ly,i1);var uy=ly.prototype;c_(uy,`BYTES_PER_ELEMENT`,{value:ty}),c_(uy,n_,{value:uy.values,writable:!0,configurable:!0}),Cg(uy,o1);function dy(e,t,...n){return Sv(i0(e,t,...v0(n)))}function fy(e){return e instanceof Int8Array||e instanceof Uint8Array||e instanceof Uint8ClampedArray||e instanceof Int16Array||e instanceof Uint16Array||e instanceof Int32Array||e instanceof Uint32Array||e instanceof ly||e instanceof Float32Array||e instanceof Float64Array}var py=class extends wa{constructor(e,t){super(t),this.parser=e}load(e,t,n,r){let i=new Th(this.manager);i.setRequestHeader(this.requestHeader),i.setPath(this.path),i.setWithCredentials(this.withCredentials),i.load(e,n=>{try{t(this.parser(n))}catch(t){r==null?console.error(t):r(t),this.manager.itemError(e)}},n,r)}};function my(e){let t=e instanceof Int8Array?nr:e instanceof Uint8Array||e instanceof Uint8ClampedArray?hi:e instanceof Int16Array?Ti:e instanceof Uint16Array?rr:e instanceof Int32Array?ae:e instanceof Uint32Array?Er:e instanceof ly?dr:e instanceof Float32Array||e instanceof Float64Array?v:null;return ph(t!=null),t}var hy=class extends wa{constructor(e,t,n={},r){super(r),this.textureClass=e,this.parser=t,this.options={format:i,minFilter:ne,magFilter:ne,...n}}load(e,t,n,r){let i=new this.textureClass,a=new py(this.parser,this.manager);return a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(this.withCredentials),a.load(e,e=>{i.image.data=e instanceof ly?new Uint16Array(e.buffer):e;let{width:n,height:r,depth:a,...o}=this.options;n!=null&&(i.image.width=n),r!=null&&(i.image.height=r),`depth`in i.image&&a!=null&&(i.image.depth=a),i.type=my(e),Object.assign(i,o),i.needsUpdate=!0,t?.(i)},n,r),i}},gy=ot.clamp;ot.euclideanModulo,ot.inverseLerp,ot.lerp;var _y=ot.degToRad;ot.radToDeg,ot.isPowerOfTwo,ot.ceilPowerOfTwo,ot.floorPowerOfTwo,ot.normalize;function vy(e,t,n,r=0,i=1){return ot.mapLinear(e,t,n,r,i)}function yy(e){return Math.min(Math.max(e,0),1)}function by(e){return(t,n)=>{t instanceof u?Object.defineProperty(t,n,{enumerable:!0,get(){return this.defines?.[e]!=null},set(t){t!==this[n]&&(t?(this.defines??={},this.defines[e]=`1`):delete this.defines?.[e],this.needsUpdate=!0)}}):Object.defineProperty(t,n,{enumerable:!0,get(){return this.defines.has(e)},set(t){t!==this[n]&&(t?this.defines.set(e,`1`):this.defines.delete(e),this.setChanged())}})}}function xy(e){return typeof e==`number`?Math.floor(e):typeof e==`string`?parseInt(e,10):typeof e==`boolean`?+e:0}var Sy=class e{constructor(e=0,t=0,n=0,r=0){this.west=e,this.south=t,this.east=n,this.north=r}get width(){let e=this.east;return e<this.west&&(e+=Math.PI*2),e-this.west}get height(){return this.north-this.south}set(e,t,n,r){return this.west=e,this.south=t,this.east=n,this.north=r,this}clone(){return new e(this.west,this.south,this.east,this.north)}copy(e){return this.west=e.west,this.south=e.south,this.east=e.east,this.north=e.north,this}equals(e){return e.west===this.west&&e.south===this.south&&e.east===this.east&&e.north===this.north}at(e,t,n=new wh){return n.set(this.west+(this.east-this.west)*e,this.north+(this.south-this.north)*t)}fromArray(e,t=0){return this.west=e[t],this.south=e[t+1],this.east=e[t+2],this.north=e[t+3],this}toArray(e=[],t=0){return e[t]=this.west,e[t+1]=this.south,e[t+2]=this.east,e[t+3]=this.north,e}*[Symbol.iterator](){yield this.west,yield this.south,yield this.east,yield this.north}};Sy.MAX=new Sy(wh.MIN_LONGITUDE,wh.MIN_LATITUDE,wh.MAX_LONGITUDE,wh.MAX_LATITUDE);var Cy=/^[ \t]*#include +"([\w\d./]+)"/gm;function wy(e,t){return e.replace(Cy,(e,n)=>{let r=n.split(`/`).reduce((e,t)=>typeof e!=`string`&&e!=null?e[t]:void 0,t);if(typeof r!=`string`)throw Error(`Could not find include for ${n}.`);return wy(r,t)})}var Ty;function Ey(){if(Ty!=null)return Ty;let e=new Uint32Array([268435456]);return Ty=new Uint8Array(e.buffer,e.byteOffset,e.byteLength)[0]===0}function e2(e,t,n,r=!0){if(r===Ey())return new t(e);let i=Object.assign(new DataView(e),{getFloat16(e,t){return dy(this,e,t)}}),a=new t(i.byteLength/t.BYTES_PER_ELEMENT);for(let e=0,o=0;e<a.length;++e,o+=t.BYTES_PER_ELEMENT)a[e]=i[n](o,r);return a}var t2=(e,t)=>e2(e,ly,`getFloat16`,t),n2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*(?:i\s*\+\+|\+\+\s*i)\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function r2(e,t,n,r){let i=``;for(let e=parseInt(t,10);e<parseInt(n,10);++e)i+=r.replace(/\[\s*i\s*\]/g,`[${e}]`).replace(/UNROLLED_LOOP_INDEX/g,`${e}`);return i}function i2(e){return e.replace(n2,r2)}var a2=`// Reference: https://github.com/mrdoob/three.js/blob/r171/examples/jsm/csm/CSMShader.js

#ifndef SHADOW_CASCADE_COUNT
#error "SHADOW_CASCADE_COUNT macro must be defined."
#endif // SHADOW_CASCADE_COUNT

int getCascadeIndex(
  const mat4 viewMatrix,
  const vec3 worldPosition,
  const vec2 intervals[SHADOW_CASCADE_COUNT],
  const float near,
  const float far
) {
  vec4 viewPosition = viewMatrix * vec4(worldPosition, 1.0);
  float depth = viewZToOrthographicDepth(viewPosition.z, near, far);
  vec2 interval;
  #pragma unroll_loop_start
  for (int i = 0; i < 4; ++i) {
    #if UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT
    interval = intervals[i];
    if (depth >= interval.x && depth < interval.y) {
      return UNROLLED_LOOP_INDEX;
    }
    #endif // UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT
  }
  #pragma unroll_loop_end
  return SHADOW_CASCADE_COUNT - 1;
}

int getFadedCascadeIndex(
  const mat4 viewMatrix,
  const vec3 worldPosition,
  const vec2 intervals[SHADOW_CASCADE_COUNT],
  const float near,
  const float far,
  const float jitter
) {
  vec4 viewPosition = viewMatrix * vec4(worldPosition, 1.0);
  float depth = viewZToOrthographicDepth(viewPosition.z, near, far);

  vec2 interval;
  float intervalCenter;
  float closestEdge;
  float margin;
  int nextIndex = -1;
  int prevIndex = -1;
  float alpha;

  #pragma unroll_loop_start
  for (int i = 0; i < 4; ++i) {
    #if UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT
    interval = intervals[i];
    intervalCenter = (interval.x + interval.y) * 0.5;
    closestEdge = depth < intervalCenter ? interval.x : interval.y;
    margin = closestEdge * closestEdge * 0.5;
    interval += margin * vec2(-0.5, 0.5);

    #if UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT - 1
    if (depth >= interval.x && depth < interval.y) {
      prevIndex = nextIndex;
      nextIndex = UNROLLED_LOOP_INDEX;
      alpha = saturate(min(depth - interval.x, interval.y - depth) / margin);
    }
    #else // UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT - 1
    // Don't fade out the last cascade.
    if (depth >= interval.x) {
      prevIndex = nextIndex;
      nextIndex = UNROLLED_LOOP_INDEX;
      alpha = saturate((depth - interval.x) / margin);
    }
    #endif // UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT - 1
    #endif // UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT
  }
  #pragma unroll_loop_end

  return jitter <= alpha
    ? nextIndex
    : prevIndex;
}
`,o2=`// cSpell:words logdepthbuf

#ifdef DEPTH_PACKING
float readDepthValue(const sampler2D depthBuffer, const vec2 uv) {
  #if DEPTH_PACKING == 3201
  return unpackRGBAToDepth(texture(depthBuffer, uv));
  #else // DEPTH_PACKING == 3201
  return texture(depthBuffer, uv).r;
  #endif // DEPTH_PACKING == 3201
}
#endif // DEPTH_PACKING

float reverseLogDepth(const float depth, const float near, const float far) {
  #if defined(USE_LOGDEPTHBUF) || defined(USE_LOGARITHMIC_DEPTH_BUFFER)
  float d = pow(2.0, depth * log2(far + 1.0)) - 1.0;
  float a = far / (far - near);
  float b = far * near / (near - far);
  return a + b / d;
  #else // defined(USE_LOGARITHMIC_DEPTH_BUFFER) || defined(USE_LOGARITHMIC_DEPTH_BUFFER)
  return depth;
  #endif // defined(USE_LOGARITHMIC_DEPTH_BUFFER) || defined(USE_LOGARITHMIC_DEPTH_BUFFER)
}

float linearizeDepth(const float depth, const float near, const float far) {
  float ndc = depth * 2.0 - 1.0;
  return 2.0 * near * far / (far + near - ndc * (far - near));
}
`,s2=`// Reference: https://advances.realtimerendering.com/s2014/index.html#_NEXT_GENERATION_POST

float interleavedGradientNoise(const vec2 coord) {
  const vec3 magic = vec3(0.06711056, 0.00583715, 52.9829189);
  return fract(magic.z * fract(dot(coord, magic.xy)));
}
`,c2=`#if !defined(saturate)
#define saturate(a) clamp(a, 0.0, 1.0)
#endif // !defined(saturate)

float remap(const float x, const float min1, const float max1, const float min2, const float max2) {
  return min2 + (x - min1) / (max1 - min1) * (max2 - min2);
}

vec2 remap(const vec2 x, const vec2 min1, const vec2 max1, const vec2 min2, const vec2 max2) {
  return min2 + (x - min1) / (max1 - min1) * (max2 - min2);
}

vec3 remap(const vec3 x, const vec3 min1, const vec3 max1, const vec3 min2, const vec3 max2) {
  return min2 + (x - min1) / (max1 - min1) * (max2 - min2);
}

vec4 remap(const vec4 x, const vec4 min1, const vec4 max1, const vec4 min2, const vec4 max2) {
  return min2 + (x - min1) / (max1 - min1) * (max2 - min2);
}

float remapClamped(
  const float x,
  const float min1,
  const float max1,
  const float min2,
  const float max2
) {
  return clamp(min2 + (x - min1) / (max1 - min1) * (max2 - min2), min2, max2);
}

vec2 remapClamped(
  const vec2 x,
  const vec2 min1,
  const vec2 max1,
  const vec2 min2,
  const vec2 max2
) {
  return clamp(min2 + (x - min1) / (max1 - min1) * (max2 - min2), min2, max2);
}

vec3 remapClamped(
  const vec3 x,
  const vec3 min1,
  const vec3 max1,
  const vec3 min2,
  const vec3 max2
) {
  return clamp(min2 + (x - min1) / (max1 - min1) * (max2 - min2), min2, max2);
}

vec4 remapClamped(
  const vec4 x,
  const vec4 min1,
  const vec4 max1,
  const vec4 min2,
  const vec4 max2
) {
  return clamp(min2 + (x - min1) / (max1 - min1) * (max2 - min2), min2, max2);
}

// Implicitly remap to 0 and 1
float remap(const float x, const float min1, const float max1) {
  return (x - min1) / (max1 - min1);
}

vec2 remap(const vec2 x, const vec2 min1, const vec2 max1) {
  return (x - min1) / (max1 - min1);
}

vec3 remap(const vec3 x, const vec3 min1, const vec3 max1) {
  return (x - min1) / (max1 - min1);
}

vec4 remap(const vec4 x, const vec4 min1, const vec4 max1) {
  return (x - min1) / (max1 - min1);
}

float remapClamped(const float x, const float min1, const float max1) {
  return saturate((x - min1) / (max1 - min1));
}

vec2 remapClamped(const vec2 x, const vec2 min1, const vec2 max1) {
  return saturate((x - min1) / (max1 - min1));
}

vec3 remapClamped(const vec3 x, const vec3 min1, const vec3 max1) {
  return saturate((x - min1) / (max1 - min1));
}

vec4 remapClamped(const vec4 x, const vec4 min1, const vec4 max1) {
  return saturate((x - min1) / (max1 - min1));
}
`,l2=`// Reference: https://jcgt.org/published/0003/02/01/paper.pdf

vec2 signNotZero(vec2 v) {
  return vec2(v.x >= 0.0 ? 1.0 : -1.0, v.y >= 0.0 ? 1.0 : -1.0);
}

vec2 packNormalToVec2(vec3 v) {
  vec2 p = v.xy * (1.0 / (abs(v.x) + abs(v.y) + abs(v.z)));
  return v.z <= 0.0
    ? (1.0 - abs(p.yx)) * signNotZero(p)
    : p;
}

vec3 unpackVec2ToNormal(vec2 e) {
  vec3 v = vec3(e.xy, 1.0 - abs(e.x) - abs(e.y));
  if (v.z < 0.0) {
    v.xy = (1.0 - abs(v.yx)) * signNotZero(v.xy);
  }
  return normalize(v);
}
`,u2=`float raySphereFirstIntersection(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const float radius
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  float c = dot(a, a) - radius * radius;
  float discriminant = b * b - 4.0 * c;
  return discriminant < 0.0
    ? -1.0
    : (-b - sqrt(discriminant)) * 0.5;
}

float raySphereFirstIntersection(const vec3 origin, const vec3 direction, const float radius) {
  return raySphereFirstIntersection(origin, direction, vec3(0.0), radius);
}

vec4 raySphereFirstIntersection(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const vec4 radius
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  vec4 c = dot(a, a) - radius * radius;
  vec4 discriminant = b * b - 4.0 * c;
  vec4 mask = step(discriminant, vec4(0.0));
  return mix((-b - sqrt(max(vec4(0.0), discriminant))) * 0.5, vec4(-1.0), mask);
}

vec4 raySphereFirstIntersection(const vec3 origin, const vec3 direction, const vec4 radius) {
  return raySphereFirstIntersection(origin, direction, vec3(0.0), radius);
}

float raySphereSecondIntersection(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const float radius
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  float c = dot(a, a) - radius * radius;
  float discriminant = b * b - 4.0 * c;
  return discriminant < 0.0
    ? -1.0
    : (-b + sqrt(discriminant)) * 0.5;
}

float raySphereSecondIntersection(const vec3 origin, const vec3 direction, const float radius) {
  return raySphereSecondIntersection(origin, direction, vec3(0.0), radius);
}

vec4 raySphereSecondIntersection(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const vec4 radius
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  vec4 c = dot(a, a) - radius * radius;
  vec4 discriminant = b * b - 4.0 * c;
  vec4 mask = step(discriminant, vec4(0.0));
  return mix((-b + sqrt(max(vec4(0.0), discriminant))) * 0.5, vec4(-1.0), mask);
}

vec4 raySphereSecondIntersection(const vec3 origin, const vec3 direction, const vec4 radius) {
  return raySphereSecondIntersection(origin, direction, vec3(0.0), radius);
}

void raySphereIntersections(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const float radius,
  out float intersection1,
  out float intersection2
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  float c = dot(a, a) - radius * radius;
  float discriminant = b * b - 4.0 * c;
  if (discriminant < 0.0) {
    intersection1 = -1.0;
    intersection2 = -1.0;
    return;
  } else {
    float Q = sqrt(discriminant);
    intersection1 = (-b - Q) * 0.5;
    intersection2 = (-b + Q) * 0.5;
  }
}

void raySphereIntersections(
  const vec3 origin,
  const vec3 direction,
  const float radius,
  out float intersection1,
  out float intersection2
) {
  raySphereIntersections(origin, direction, vec3(0.0), radius, intersection1, intersection2);
}

void raySphereIntersections(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const vec4 radius,
  out vec4 intersection1,
  out vec4 intersection2
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  vec4 c = dot(a, a) - radius * radius;
  vec4 discriminant = b * b - 4.0 * c;
  vec4 mask = step(discriminant, vec4(0.0));
  vec4 Q = sqrt(max(vec4(0.0), discriminant));
  intersection1 = mix((-b - Q) * 0.5, vec4(-1.0), mask);
  intersection2 = mix((-b + Q) * 0.5, vec4(-1.0), mask);
}

void raySphereIntersections(
  const vec3 origin,
  const vec3 direction,
  const vec4 radius,
  out vec4 intersection1,
  out vec4 intersection2
) {
  raySphereIntersections(origin, direction, vec3(0.0), radius, intersection1, intersection2);
}
`,d2=`vec3 screenToView(
  const vec2 uv,
  const float depth,
  const float viewZ,
  const mat4 projectionMatrix,
  const mat4 inverseProjectionMatrix
) {
  vec4 clip = vec4(vec3(uv, depth) * 2.0 - 1.0, 1.0);
  float clipW = projectionMatrix[2][3] * viewZ + projectionMatrix[3][3];
  clip *= clipW;
  return (inverseProjectionMatrix * clip).xyz;
}
`,f2=`// Reference: https://www.gamedev.net/tutorials/programming/graphics/contact-hardening-soft-shadows-made-fast-r4906/

vec2 vogelDisk(const int index, const int sampleCount, const float phi) {
  const float goldenAngle = 2.39996322972865332;
  float r = sqrt(float(index) + 0.5) / sqrt(float(sampleCount));
  float theta = float(index) * goldenAngle + phi;
  return r * vec2(cos(theta), sin(theta));
}
`,p2=`https://media.githubusercontent.com/media/takram-design-engineering/three-geospatial/eac103980f20c0956f2d3215833e73514be08462/packages/atmosphere/assets`,m2=.001,h2=new G;function g2(e,t,n,r){let i=n.projectOnSurface(e,h2);return i==null?r.setScalar(0):n.getOsculatingSphereCenter(i,t,r).negate()}typeof window<`u`&&window.requestIdleCallback!=null&&window.requestIdleCallback;var _2=`// Based on: https://github.com/ebruneton/precomputed_atmospheric_scattering/blob/master/atmosphere/functions.glsl

/**
 * Copyright (c) 2017 Eric Bruneton
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holders nor the names of its
 *    contributors may be used to endorse or promote products derived from
 *    this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF
 * THE POSSIBILITY OF SUCH DAMAGE.
 *
 * Precomputed Atmospheric Scattering
 * Copyright (c) 2008 INRIA
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holders nor the names of its
 *    contributors may be used to endorse or promote products derived from
 *    this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF
 * THE POSSIBILITY OF SUCH DAMAGE.
 */

Number ClampCosine(const Number mu) {
  return clamp(mu, Number(-1.0), Number(1.0));
}

Length ClampDistance(const Length d) {
  return max(d, 0.0 * m);
}

Length ClampRadius(const AtmosphereParameters atmosphere, const Length r) {
  return clamp(r, atmosphere.bottom_radius, atmosphere.top_radius);
}

Length SafeSqrt(const Area a) {
  return sqrt(max(a, 0.0 * m2));
}

Length DistanceToTopAtmosphereBoundary(const AtmosphereParameters atmosphere,
    const Length r, const Number mu) {
  assert(r <= atmosphere.top_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  Area discriminant = r * r * (mu * mu - 1.0) +
      atmosphere.top_radius * atmosphere.top_radius;
  return ClampDistance(-r * mu + SafeSqrt(discriminant));
}

Length DistanceToBottomAtmosphereBoundary(const AtmosphereParameters atmosphere,
    const Length r, const Number mu) {
  assert(r >= atmosphere.bottom_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  Area discriminant = r * r * (mu * mu - 1.0) +
      atmosphere.bottom_radius * atmosphere.bottom_radius;
  return ClampDistance(-r * mu - SafeSqrt(discriminant));
}

bool RayIntersectsGround(const AtmosphereParameters atmosphere,
    const Length r, const Number mu) {
  assert(r >= atmosphere.bottom_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  return mu < 0.0 && r * r * (mu * mu - 1.0) +
      atmosphere.bottom_radius * atmosphere.bottom_radius >= 0.0 * m2;
}

Number GetTextureCoordFromUnitRange(const Number x, const int texture_size) {
  return 0.5 / Number(texture_size) + x * (1.0 - 1.0 / Number(texture_size));
}

vec2 GetTransmittanceTextureUvFromRMu(const AtmosphereParameters atmosphere,
    const Length r, const Number mu) {
  assert(r >= atmosphere.bottom_radius && r <= atmosphere.top_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  // Distance to top atmosphere boundary for a horizontal ray at ground level.
  Length H = sqrt(atmosphere.top_radius * atmosphere.top_radius -
      atmosphere.bottom_radius * atmosphere.bottom_radius);
  // Distance to the horizon.
  Length rho =
      SafeSqrt(r * r - atmosphere.bottom_radius * atmosphere.bottom_radius);
  // Distance to the top atmosphere boundary for the ray (r,mu), and its minimum
  // and maximum values over all mu - obtained for (r,1) and (r,mu_horizon).
  Length d = DistanceToTopAtmosphereBoundary(atmosphere, r, mu);
  Length d_min = atmosphere.top_radius - r;
  Length d_max = rho + H;
  Number x_mu = (d - d_min) / (d_max - d_min);
  Number x_r = rho / H;
  return vec2(GetTextureCoordFromUnitRange(x_mu, TRANSMITTANCE_TEXTURE_WIDTH),
              GetTextureCoordFromUnitRange(x_r, TRANSMITTANCE_TEXTURE_HEIGHT));
}

DimensionlessSpectrum GetTransmittanceToTopAtmosphereBoundary(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const Length r, const Number mu) {
  assert(r >= atmosphere.bottom_radius && r <= atmosphere.top_radius);
  vec2 uv = GetTransmittanceTextureUvFromRMu(atmosphere, r, mu);
  // @shotamatsuda: Added for the precomputation stage in half-float precision.
  #ifdef TRANSMITTANCE_PRECISION_LOG
  // Manually interpolate the transmittance instead of the optical depth.
  const vec2 size = vec2(TRANSMITTANCE_TEXTURE_WIDTH, TRANSMITTANCE_TEXTURE_HEIGHT);
  const vec3 texel_size = vec3(1.0 / size, 0.0);
  vec2 coord = (uv * size) - 0.5;
  vec2 i = (floor(coord) + 0.5) * texel_size.xy;
  vec2 f = fract(coord);
  vec4 t1 = exp(-texture(transmittance_texture, i));
  vec4 t2 = exp(-texture(transmittance_texture, i + texel_size.xz));
  vec4 t3 = exp(-texture(transmittance_texture, i + texel_size.zy));
  vec4 t4 = exp(-texture(transmittance_texture, i + texel_size.xy));
  return DimensionlessSpectrum(mix(mix(t1, t2, f.x), mix(t3, t4, f.x), f.y));
  #else // TRANSMITTANCE_PRECISION_LOG
  return DimensionlessSpectrum(texture(transmittance_texture, uv));
  #endif // TRANSMITTANCE_PRECISION_LOG
}

DimensionlessSpectrum GetTransmittance(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const Length r, const Number mu, const Length d,
    const bool ray_r_mu_intersects_ground) {
  assert(r >= atmosphere.bottom_radius && r <= atmosphere.top_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  assert(d >= 0.0 * m);

  Length r_d = ClampRadius(atmosphere, sqrt(d * d + 2.0 * r * mu * d + r * r));
  Number mu_d = ClampCosine((r * mu + d) / r_d);

  if (ray_r_mu_intersects_ground) {
    return min(
        GetTransmittanceToTopAtmosphereBoundary(
            atmosphere, transmittance_texture, r_d, -mu_d) /
        GetTransmittanceToTopAtmosphereBoundary(
            atmosphere, transmittance_texture, r, -mu),
        DimensionlessSpectrum(1.0));
  } else {
    return min(
        GetTransmittanceToTopAtmosphereBoundary(
            atmosphere, transmittance_texture, r, mu) /
        GetTransmittanceToTopAtmosphereBoundary(
            atmosphere, transmittance_texture, r_d, mu_d),
        DimensionlessSpectrum(1.0));
  }
}

DimensionlessSpectrum GetTransmittanceToSun(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const Length r, const Number mu_s) {
  Number sin_theta_h = atmosphere.bottom_radius / r;
  Number cos_theta_h = -sqrt(max(1.0 - sin_theta_h * sin_theta_h, 0.0));
  return GetTransmittanceToTopAtmosphereBoundary(
          atmosphere, transmittance_texture, r, mu_s) *
      smoothstep(-sin_theta_h * atmosphere.sun_angular_radius / rad,
                 sin_theta_h * atmosphere.sun_angular_radius / rad,
                 mu_s - cos_theta_h);
}

InverseSolidAngle RayleighPhaseFunction(const Number nu) {
  InverseSolidAngle k = 3.0 / (16.0 * PI * sr);
  return k * (1.0 + nu * nu);
}

InverseSolidAngle MiePhaseFunction(const Number g, const Number nu) {
  InverseSolidAngle k = 3.0 / (8.0 * PI * sr) * (1.0 - g * g) / (2.0 + g * g);
  return k * (1.0 + nu * nu) / pow(1.0 + g * g - 2.0 * g * nu, 1.5);
}

vec4 GetScatteringTextureUvwzFromRMuMuSNu(const AtmosphereParameters atmosphere,
    const Length r, const Number mu, const Number mu_s, const Number nu,
    const bool ray_r_mu_intersects_ground) {
  assert(r >= atmosphere.bottom_radius && r <= atmosphere.top_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  assert(mu_s >= -1.0 && mu_s <= 1.0);
  assert(nu >= -1.0 && nu <= 1.0);

  // Distance to top atmosphere boundary for a horizontal ray at ground level.
  Length H = sqrt(atmosphere.top_radius * atmosphere.top_radius -
      atmosphere.bottom_radius * atmosphere.bottom_radius);
  // Distance to the horizon.
  Length rho =
      SafeSqrt(r * r - atmosphere.bottom_radius * atmosphere.bottom_radius);
  Number u_r = GetTextureCoordFromUnitRange(rho / H, SCATTERING_TEXTURE_R_SIZE);

  // Discriminant of the quadratic equation for the intersections of the ray
  // (r,mu) with the ground (see RayIntersectsGround).
  Length r_mu = r * mu;
  Area discriminant =
      r_mu * r_mu - r * r + atmosphere.bottom_radius * atmosphere.bottom_radius;
  Number u_mu;
  if (ray_r_mu_intersects_ground) {
    // Distance to the ground for the ray (r,mu), and its minimum and maximum
    // values over all mu - obtained for (r,-1) and (r,mu_horizon).
    Length d = -r_mu - SafeSqrt(discriminant);
    Length d_min = r - atmosphere.bottom_radius;
    Length d_max = rho;
    u_mu = 0.5 - 0.5 * GetTextureCoordFromUnitRange(d_max == d_min ? 0.0 :
        (d - d_min) / (d_max - d_min), SCATTERING_TEXTURE_MU_SIZE / 2);
  } else {
    // Distance to the top atmosphere boundary for the ray (r,mu), and its
    // minimum and maximum values over all mu - obtained for (r,1) and
    // (r,mu_horizon).
    Length d = -r_mu + SafeSqrt(discriminant + H * H);
    Length d_min = atmosphere.top_radius - r;
    Length d_max = rho + H;
    u_mu = 0.5 + 0.5 * GetTextureCoordFromUnitRange(
        (d - d_min) / (d_max - d_min), SCATTERING_TEXTURE_MU_SIZE / 2);
  }

  Length d = DistanceToTopAtmosphereBoundary(
      atmosphere, atmosphere.bottom_radius, mu_s);
  Length d_min = atmosphere.top_radius - atmosphere.bottom_radius;
  Length d_max = H;
  Number a = (d - d_min) / (d_max - d_min);
  Length D = DistanceToTopAtmosphereBoundary(
      atmosphere, atmosphere.bottom_radius, atmosphere.mu_s_min);
  Number A = (D - d_min) / (d_max - d_min);
  // An ad-hoc function equal to 0 for mu_s = mu_s_min (because then d = D and
  // thus a = A), equal to 1 for mu_s = 1 (because then d = d_min and thus
  // a = 0), and with a large slope around mu_s = 0, to get more texture
  // samples near the horizon.
  Number u_mu_s = GetTextureCoordFromUnitRange(
      max(1.0 - a / A, 0.0) / (1.0 + a), SCATTERING_TEXTURE_MU_S_SIZE);

  Number u_nu = (nu + 1.0) / 2.0;
  return vec4(u_nu, u_mu_s, u_mu, u_r);
}

vec2 GetIrradianceTextureUvFromRMuS(const AtmosphereParameters atmosphere,
    const Length r, const Number mu_s) {
  assert(r >= atmosphere.bottom_radius && r <= atmosphere.top_radius);
  assert(mu_s >= -1.0 && mu_s <= 1.0);
  Number x_r = (r - atmosphere.bottom_radius) /
      (atmosphere.top_radius - atmosphere.bottom_radius);
  Number x_mu_s = mu_s * 0.5 + 0.5;
  return vec2(GetTextureCoordFromUnitRange(x_mu_s, IRRADIANCE_TEXTURE_WIDTH),
              GetTextureCoordFromUnitRange(x_r, IRRADIANCE_TEXTURE_HEIGHT));
}

IrradianceSpectrum GetIrradiance(
    const AtmosphereParameters atmosphere,
    const IrradianceTexture irradiance_texture,
    const Length r, const Number mu_s) {
  vec2 uv = GetIrradianceTextureUvFromRMuS(atmosphere, r, mu_s);
  return IrradianceSpectrum(texture(irradiance_texture, uv));
}
`,v2=`// Based on: https://github.com/ebruneton/precomputed_atmospheric_scattering/blob/master/atmosphere/definitions.glsl

/**
 * Copyright (c) 2017 Eric Bruneton
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holders nor the names of its
 *    contributors may be used to endorse or promote products derived from
 *    this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF
 * THE POSSIBILITY OF SUCH DAMAGE.
 */

#define assert(x)

#define Length float
#define Wavelength float
#define Angle float
#define SolidAngle float
#define Power float
#define LuminousPower float

#define Number float
#define InverseLength float
#define Area float
#define Volume float
#define NumberDensity float
#define Irradiance float
#define Radiance float
#define SpectralPower float
#define SpectralIrradiance float
#define SpectralRadiance float
#define SpectralRadianceDensity float
#define ScatteringCoefficient float
#define InverseSolidAngle float
#define LuminousIntensity float
#define Luminance float
#define Illuminance float

// A generic function from Wavelength to some other type.
#define AbstractSpectrum vec3
// A function from Wavelength to Number.
#define DimensionlessSpectrum vec3
// A function from Wavelength to SpectralPower.
#define PowerSpectrum vec3
// A function from Wavelength to SpectralIrradiance.
#define IrradianceSpectrum vec3
// A function from Wavelength to SpectralRadiance.
#define RadianceSpectrum vec3
// A function from Wavelength to SpectralRadianceDensity.
#define RadianceDensitySpectrum vec3
// A function from Wavelength to ScatteringCoefficient.
#define ScatteringSpectrum vec3

// A position in 3D (3 length values).
#define Position vec3
// A unit direction vector in 3D (3 unit-less values).
#define Direction vec3
// A vector of 3 luminance values.
#define Luminance3 vec3
// A vector of 3 illuminance values.
#define Illuminance3 vec3

#define TransmittanceTexture sampler2D
#define AbstractScatteringTexture sampler3D
#define ReducedScatteringTexture sampler3D
#define ScatteringTexture sampler3D
#define ScatteringDensityTexture sampler3D
#define IrradianceTexture sampler2D

const Length m = 1.0;
const Wavelength nm = 1.0;
const Angle rad = 1.0;
const SolidAngle sr = 1.0;
const Power watt = 1.0;
const LuminousPower lm = 1.0;

#if !defined(PI)
const float PI = 3.14159265358979323846;
#endif // !defined(PI)

const Length km = 1000.0 * m;
const Area m2 = m * m;
const Volume m3 = m * m * m;
const Angle pi = PI * rad;
const Angle deg = pi / 180.0;
const Irradiance watt_per_square_meter = watt / m2;
const Radiance watt_per_square_meter_per_sr = watt / (m2 * sr);
const SpectralIrradiance watt_per_square_meter_per_nm = watt / (m2 * nm);
const SpectralRadiance watt_per_square_meter_per_sr_per_nm = watt / (m2 * sr * nm);
const SpectralRadianceDensity watt_per_cubic_meter_per_sr_per_nm = watt / (m3 * sr * nm);
const LuminousIntensity cd = lm / sr;
const LuminousIntensity kcd = 1000.0 * cd;
const Luminance cd_per_square_meter = cd / m2;
const Luminance kcd_per_square_meter = kcd / m2;

struct DensityProfileLayer {
  Length width;
  Number exp_term;
  InverseLength exp_scale;
  InverseLength linear_term;
  Number constant_term;
};

struct DensityProfile {
  DensityProfileLayer layers[2];
};

// See AtmosphereParameter.ts for further details.
struct AtmosphereParameters {
  IrradianceSpectrum solar_irradiance;
  Angle sun_angular_radius;
  Length bottom_radius;
  Length top_radius;
  DensityProfile rayleigh_density;
  ScatteringSpectrum rayleigh_scattering;
  DensityProfile mie_density;
  ScatteringSpectrum mie_scattering;
  ScatteringSpectrum mie_extinction;
  Number mie_phase_function_g;
  DensityProfile absorption_density;
  ScatteringSpectrum absorption_extinction;
  DimensionlessSpectrum ground_albedo;
  Number mu_s_min;
};
`,y2=`// Based on: https://github.com/ebruneton/precomputed_atmospheric_scattering/blob/master/atmosphere/functions.glsl

/**
 * Copyright (c) 2017 Eric Bruneton
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holders nor the names of its
 *    contributors may be used to endorse or promote products derived from
 *    this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF
 * THE POSSIBILITY OF SUCH DAMAGE.
 *
 * Precomputed Atmospheric Scattering
 * Copyright (c) 2008 INRIA
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holders nor the names of its
 *    contributors may be used to endorse or promote products derived from
 *    this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF
 * THE POSSIBILITY OF SUCH DAMAGE.
 */

#ifdef COMBINED_SCATTERING_TEXTURES
vec3 GetExtrapolatedSingleMieScattering(
    const AtmosphereParameters atmosphere, const vec4 scattering) {
  // Algebraically this can never be negative, but rounding errors can produce
  // that effect for sufficiently short view rays.
  // @shotamatsuda: Avoid division by infinitesimal values.
  // See https://github.com/takram-design-engineering/three-geospatial/issues/47
  if (scattering.r < 1e-5) {
    return vec3(0.0);
  }
  return scattering.rgb * scattering.a / scattering.r *
	    (atmosphere.rayleigh_scattering.r / atmosphere.mie_scattering.r) *
	    (atmosphere.mie_scattering / atmosphere.rayleigh_scattering);
}
#endif // COMBINED_SCATTERING_TEXTURES

IrradianceSpectrum GetCombinedScattering(
    const AtmosphereParameters atmosphere,
    const ReducedScatteringTexture scattering_texture,
    const ReducedScatteringTexture single_mie_scattering_texture,
    const Length r, const Number mu, const Number mu_s, const Number nu,
    const bool ray_r_mu_intersects_ground,
    out IrradianceSpectrum single_mie_scattering) {
  vec4 uvwz = GetScatteringTextureUvwzFromRMuMuSNu(
      atmosphere, r, mu, mu_s, nu, ray_r_mu_intersects_ground);
  Number tex_coord_x = uvwz.x * Number(SCATTERING_TEXTURE_NU_SIZE - 1);
  Number tex_x = floor(tex_coord_x);
  Number lerp = tex_coord_x - tex_x;
  vec3 uvw0 = vec3((tex_x + uvwz.y) / Number(SCATTERING_TEXTURE_NU_SIZE),
      uvwz.z, uvwz.w);
  vec3 uvw1 = vec3((tex_x + 1.0 + uvwz.y) / Number(SCATTERING_TEXTURE_NU_SIZE),
      uvwz.z, uvwz.w);
#ifdef COMBINED_SCATTERING_TEXTURES
  vec4 combined_scattering =
      texture(scattering_texture, uvw0) * (1.0 - lerp) +
      texture(scattering_texture, uvw1) * lerp;
  IrradianceSpectrum scattering = IrradianceSpectrum(combined_scattering);
  single_mie_scattering =
      GetExtrapolatedSingleMieScattering(atmosphere, combined_scattering);
#else // COMBINED_SCATTERING_TEXTURES
  IrradianceSpectrum scattering = IrradianceSpectrum(
      texture(scattering_texture, uvw0) * (1.0 - lerp) +
      texture(scattering_texture, uvw1) * lerp);
  single_mie_scattering = IrradianceSpectrum(
      texture(single_mie_scattering_texture, uvw0) * (1.0 - lerp) +
      texture(single_mie_scattering_texture, uvw1) * lerp);
#endif // COMBINED_SCATTERING_TEXTURES
  return scattering;
}

// @shotamatsuda: Added for reading higher-order scattering texture.
#ifdef HAS_HIGHER_ORDER_SCATTERING_TEXTURE
IrradianceSpectrum GetScattering(
    const AtmosphereParameters atmosphere,
    const ReducedScatteringTexture scattering_texture,
    const Length r, const Number mu, const Number mu_s, const Number nu,
    const bool ray_r_mu_intersects_ground) {
  vec4 uvwz = GetScatteringTextureUvwzFromRMuMuSNu(
      atmosphere, r, mu, mu_s, nu, ray_r_mu_intersects_ground);
  Number tex_coord_x = uvwz.x * Number(SCATTERING_TEXTURE_NU_SIZE - 1);
  Number tex_x = floor(tex_coord_x);
  Number lerp = tex_coord_x - tex_x;
  vec3 uvw0 = vec3((tex_x + uvwz.y) / Number(SCATTERING_TEXTURE_NU_SIZE),
      uvwz.z, uvwz.w);
  vec3 uvw1 = vec3((tex_x + 1.0 + uvwz.y) / Number(SCATTERING_TEXTURE_NU_SIZE),
      uvwz.z, uvwz.w);
  IrradianceSpectrum scattering = IrradianceSpectrum(
      texture(scattering_texture, uvw0) * (1.0 - lerp) +
      texture(scattering_texture, uvw1) * lerp);
  return scattering;
}
#endif // HAS_HIGHER_ORDER_SCATTERING_TEXTURE

RadianceSpectrum GetSkyRadiance(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const ReducedScatteringTexture scattering_texture,
    const ReducedScatteringTexture single_mie_scattering_texture,
    Position camera, const Direction view_ray, const Length shadow_length,
    const Direction sun_direction,
    out DimensionlessSpectrum transmittance) {
  // Compute the distance to the top atmosphere boundary along the view ray,
  // assuming the viewer is in space (or NaN if the view ray does not intersect
  // the atmosphere).
  Length r = length(camera);
  Length rmu = dot(camera, view_ray);
  // @shotamatsuda: Use SafeSqrt instead.
  // See: https://github.com/takram-design-engineering/three-geospatial/pull/26
  Length distance_to_top_atmosphere_boundary = -rmu -
      SafeSqrt(rmu * rmu - r * r +
          atmosphere.top_radius * atmosphere.top_radius);
  // If the viewer is in space and the view ray intersects the atmosphere, move
  // the viewer to the top atmosphere boundary (along the view ray):
  if (distance_to_top_atmosphere_boundary > 0.0 * m) {
    camera = camera + view_ray * distance_to_top_atmosphere_boundary;
    r = atmosphere.top_radius;
    rmu += distance_to_top_atmosphere_boundary;
  } else if (r > atmosphere.top_radius) {
    // If the view ray does not intersect the atmosphere, simply return 0.
    transmittance = DimensionlessSpectrum(1.0);
    return RadianceSpectrum(0.0 * watt_per_square_meter_per_sr_per_nm);
  }
  // Compute the r, mu, mu_s and nu parameters needed for the texture lookups.
  Number mu = rmu / r;
  Number mu_s = dot(camera, sun_direction) / r;
  Number nu = dot(view_ray, sun_direction);

  // @shotamatsuda: For rendering points below the bottom atmosphere.
  #ifdef GROUND
  bool ray_r_mu_intersects_ground = RayIntersectsGround(atmosphere, r, mu);
  #else // GROUND
  bool ray_r_mu_intersects_ground = false;
  #endif // GROUND

  transmittance = ray_r_mu_intersects_ground ? DimensionlessSpectrum(0.0) :
      GetTransmittanceToTopAtmosphereBoundary(
          atmosphere, transmittance_texture, r, mu);
  IrradianceSpectrum single_mie_scattering;
  IrradianceSpectrum scattering;
  if (shadow_length == 0.0 * m) {
    scattering = GetCombinedScattering(
        atmosphere, scattering_texture, single_mie_scattering_texture,
        r, mu, mu_s, nu, ray_r_mu_intersects_ground,
        single_mie_scattering);
  } else {
    // Case of light shafts (shadow_length is the total length noted l in our
    // paper): we omit the scattering between the camera and the point at
    // distance l, by implementing Eq. (18) of the paper (shadow_transmittance
    // is the T(x,x_s) term, scattering is the S|x_s=x+lv term).
    Length d = shadow_length;
    Length r_p =
        ClampRadius(atmosphere, sqrt(d * d + 2.0 * r * mu * d + r * r));
    Number mu_p = (r * mu + d) / r_p;
    Number mu_s_p = (r * mu_s + d * nu) / r_p;

    scattering = GetCombinedScattering(
        atmosphere, scattering_texture, single_mie_scattering_texture,
        r_p, mu_p, mu_s_p, nu, ray_r_mu_intersects_ground,
        single_mie_scattering);
    DimensionlessSpectrum shadow_transmittance =
        GetTransmittance(atmosphere, transmittance_texture,
            r, mu, shadow_length, ray_r_mu_intersects_ground);
    // @shotamatsuda: Occlude only single Rayleigh scattering by the shadow.
#ifdef HAS_HIGHER_ORDER_SCATTERING_TEXTURE
    IrradianceSpectrum higher_order_scattering = GetScattering(
        atmosphere, higher_order_scattering_texture,
        r_p, mu_p, mu_s_p, nu, ray_r_mu_intersects_ground);
    IrradianceSpectrum single_scattering = scattering - higher_order_scattering;
    scattering = single_scattering * shadow_transmittance + higher_order_scattering;
#else // HAS_HIGHER_ORDER_SCATTERING_TEXTURE
    scattering = scattering * shadow_transmittance;
#endif // HAS_HIGHER_ORDER_SCATTERING_TEXTURE
    single_mie_scattering = single_mie_scattering * shadow_transmittance;
  }
  return scattering * RayleighPhaseFunction(nu) + single_mie_scattering *
      MiePhaseFunction(atmosphere.mie_phase_function_g, nu);
}

// @shotamatsuda: Returns the point on the ray closest to the origin.
vec3 ClosestPointOnRay(const Position camera, const Position point) {
  Position ray = point - camera;
  Number t = clamp(-dot(camera, ray) / dot(ray, ray), 0.0, 1.0);
  return camera + t * ray;
}

vec2 RaySphereIntersections(
    const Position camera, const Direction direction, const Length radius) {
  float b = 2.0 * dot(direction, camera);
  float c = dot(camera, camera) - radius * radius;
  float discriminant = b * b - 4.0 * c;
  float Q = sqrt(discriminant);
  return vec2(-b - Q, -b + Q) * 0.5;
}

// @shotamatsuda: Clip the view ray at the bottom atmosphere boundary.
bool ClipAtBottomAtmosphere(
    const AtmosphereParameters atmosphere,
    const Direction view_ray, inout Position camera, inout Position point) {
  const Length eps = 0.0;
  Length bottom_radius = atmosphere.bottom_radius + eps;
  Length r_camera = length(camera);
  Length r_point = length(point);
  bool camera_below = r_camera < bottom_radius;
  bool point_below = r_point < bottom_radius;

  vec2 t = RaySphereIntersections(camera, view_ray, bottom_radius);
  Position intersection = camera + view_ray * (camera_below ? t.y : t.x);
  camera = camera_below ? intersection : camera;
  point = point_below ? intersection : point;

  return camera_below && point_below;
}

RadianceSpectrum GetSkyRadianceToPoint(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const ReducedScatteringTexture scattering_texture,
    const ReducedScatteringTexture single_mie_scattering_texture,
    Position camera, Position point, const Length shadow_length,
    const Direction sun_direction, out DimensionlessSpectrum transmittance) {
  // @shotamatsuda: Avoid artifacts when the ray does not intersect the top
  // atmosphere boundary.
  if (length(ClosestPointOnRay(camera, point)) > atmosphere.top_radius) {
    transmittance = vec3(1.0);
    return vec3(0.0);
  }

  Direction view_ray = normalize(point - camera);
  if (ClipAtBottomAtmosphere(atmosphere, view_ray, camera, point)) {
    transmittance = vec3(1.0);
    return vec3(0.0);
  }

  // Compute the distance to the top atmosphere boundary along the view ray,
  // assuming the viewer is in space (or NaN if the view ray does not intersect
  // the atmosphere).
  Length r = length(camera);
  Length rmu = dot(camera, view_ray);
  // @shotamatsuda: Use SafeSqrt instead.
  // See: https://github.com/takram-design-engineering/three-geospatial/pull/26
  Length distance_to_top_atmosphere_boundary = -rmu -
      SafeSqrt(rmu * rmu - r * r +
          atmosphere.top_radius * atmosphere.top_radius);
  // If the viewer is in space and the view ray intersects the atmosphere, move
  // the viewer to the top atmosphere boundary (along the view ray):
  if (distance_to_top_atmosphere_boundary > 0.0 * m) {
    camera = camera + view_ray * distance_to_top_atmosphere_boundary;
    r = atmosphere.top_radius;
    rmu += distance_to_top_atmosphere_boundary;
  }

  // Compute the r, mu, mu_s and nu parameters for the first texture lookup.
  Number mu = rmu / r;
  Number mu_s = dot(camera, sun_direction) / r;
  Number nu = dot(view_ray, sun_direction);
  Length d = length(point - camera);
  bool ray_r_mu_intersects_ground = RayIntersectsGround(atmosphere, r, mu);

  // @shotamatsuda: Hack to avoid rendering artifacts near the horizon, due to
  // finite atmosphere texture resolution and finite floating point precision.
  // See: https://github.com/ebruneton/precomputed_atmospheric_scattering/pull/32
  if (!ray_r_mu_intersects_ground) {
    Number mu_horizon = -SafeSqrt(1.0 -
        (atmosphere.bottom_radius * atmosphere.bottom_radius) / (r * r));
    const Number eps = 0.004;
    mu = max(mu, mu_horizon + eps);
  }

  transmittance = GetTransmittance(atmosphere, transmittance_texture,
      r, mu, d, ray_r_mu_intersects_ground);

  IrradianceSpectrum single_mie_scattering;
  IrradianceSpectrum scattering = GetCombinedScattering(
      atmosphere, scattering_texture, single_mie_scattering_texture,
      r, mu, mu_s, nu, ray_r_mu_intersects_ground,
      single_mie_scattering);

  // Compute the r, mu, mu_s and nu parameters for the second texture lookup.
  // If shadow_length is not 0 (case of light shafts), we want to ignore the
  // scattering along the last shadow_length meters of the view ray, which we
  // do by subtracting shadow_length from d (this way scattering_p is equal to
  // the S|x_s=x_0-lv term in Eq. (17) of our paper).
  d = max(d - shadow_length, 0.0 * m);
  Length r_p = ClampRadius(atmosphere, sqrt(d * d + 2.0 * r * mu * d + r * r));
  Number mu_p = (r * mu + d) / r_p;
  Number mu_s_p = (r * mu_s + d * nu) / r_p;

  IrradianceSpectrum single_mie_scattering_p;
  IrradianceSpectrum scattering_p = GetCombinedScattering(
      atmosphere, scattering_texture, single_mie_scattering_texture,
      r_p, mu_p, mu_s_p, nu, ray_r_mu_intersects_ground,
      single_mie_scattering_p);

  // Combine the lookup results to get the scattering between camera and point.
  DimensionlessSpectrum shadow_transmittance = transmittance;
  if (shadow_length > 0.0 * m) {
    // This is the T(x,x_s) term in Eq. (17) of our paper, for light shafts.
    shadow_transmittance = GetTransmittance(atmosphere, transmittance_texture,
        r, mu, d, ray_r_mu_intersects_ground);
  }
  // @shotamatsuda: Occlude only single Rayleigh scattering by the shadow.
#ifdef HAS_HIGHER_ORDER_SCATTERING_TEXTURE
  IrradianceSpectrum higher_order_scattering = GetScattering(
      atmosphere, higher_order_scattering_texture,
      r, mu, mu_s, nu, ray_r_mu_intersects_ground);
  IrradianceSpectrum single_scattering = scattering - higher_order_scattering;
  IrradianceSpectrum higher_order_scattering_p = GetScattering(
      atmosphere, higher_order_scattering_texture,
      r_p, mu_p, mu_s_p, nu, ray_r_mu_intersects_ground);
  IrradianceSpectrum single_scattering_p =
      scattering_p - higher_order_scattering_p;
  scattering =
      single_scattering - shadow_transmittance * single_scattering_p +
      higher_order_scattering - transmittance * higher_order_scattering_p;
#else // HAS_HIGHER_ORDER_SCATTERING_TEXTURE
  scattering = scattering - shadow_transmittance * scattering_p;
#endif // HAS_HIGHER_ORDER_SCATTERING_TEXTURE

  single_mie_scattering =
      single_mie_scattering - shadow_transmittance * single_mie_scattering_p;
#ifdef COMBINED_SCATTERING_TEXTURES
  single_mie_scattering = GetExtrapolatedSingleMieScattering(
      atmosphere, vec4(scattering, single_mie_scattering.r));
#endif // COMBINED_SCATTERING_TEXTURES

  // Hack to avoid rendering artifacts when the sun is below the horizon.
  single_mie_scattering = single_mie_scattering *
      smoothstep(Number(0.0), Number(0.01), mu_s);

  return scattering * RayleighPhaseFunction(nu) + single_mie_scattering *
      MiePhaseFunction(atmosphere.mie_phase_function_g, nu);
}

IrradianceSpectrum GetSunAndSkyIrradiance(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const IrradianceTexture irradiance_texture,
    const Position point, const Direction normal, const Direction sun_direction,
    out IrradianceSpectrum sky_irradiance) {
  Length r = length(point);
  Number mu_s = dot(point, sun_direction) / r;

  // Indirect irradiance (approximated if the surface is not horizontal).
  sky_irradiance = GetIrradiance(atmosphere, irradiance_texture, r, mu_s) *
      (1.0 + dot(normal, point) / r) * 0.5;

  // Direct irradiance.
  return atmosphere.solar_irradiance *
      GetTransmittanceToSun(
          atmosphere, transmittance_texture, r, mu_s) *
      max(dot(normal, sun_direction), 0.0);
}

// @shotamatsuda: Added for the clouds.
IrradianceSpectrum GetSunAndSkyScalarIrradiance(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const IrradianceTexture irradiance_texture,
    const Position point, const Direction sun_direction,
    out IrradianceSpectrum sky_irradiance) {
  Length r = length(point);
  Number mu_s = dot(point, sun_direction) / r;

  // Indirect irradiance. Integral over sphere yields 2π.
  sky_irradiance = GetIrradiance(atmosphere, irradiance_texture, r, mu_s) *
      2.0 * PI;

  // Direct irradiance. Omit the cosine term.
  return atmosphere.solar_irradiance *
      GetTransmittanceToSun(atmosphere, transmittance_texture, r, mu_s);
}

Luminance3 GetSolarLuminance() {
  return ATMOSPHERE.solar_irradiance /
      (PI * ATMOSPHERE.sun_angular_radius * ATMOSPHERE.sun_angular_radius) *
      SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
}

Luminance3 GetSkyLuminance(
    const Position camera, Direction view_ray, const Length shadow_length,
    const Direction sun_direction, out DimensionlessSpectrum transmittance) {
  return GetSkyRadiance(ATMOSPHERE, transmittance_texture,
      scattering_texture, single_mie_scattering_texture,
      camera, view_ray, shadow_length, sun_direction,
      transmittance) * SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;
}

Luminance3 GetSkyLuminanceToPoint(
    const Position camera, const Position point, const Length shadow_length,
    const Direction sun_direction, out DimensionlessSpectrum transmittance) {
  return GetSkyRadianceToPoint(ATMOSPHERE, transmittance_texture,
      scattering_texture, single_mie_scattering_texture,
      camera, point, shadow_length, sun_direction, transmittance) *
      SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;
}

Illuminance3 GetSunAndSkyIlluminance(
    const Position p, const Direction normal, const Direction sun_direction,
    out IrradianceSpectrum sky_irradiance) {
  IrradianceSpectrum sun_irradiance = GetSunAndSkyIrradiance(
      ATMOSPHERE, transmittance_texture, irradiance_texture, p, normal,
      sun_direction, sky_irradiance);
  sky_irradiance *= SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;
  return sun_irradiance * SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
}

// @shotamatsuda: Added for the clouds.
Illuminance3 GetSunAndSkyScalarIlluminance(
    const Position p, const Direction sun_direction,
    out IrradianceSpectrum sky_irradiance) {
  IrradianceSpectrum sun_irradiance = GetSunAndSkyScalarIrradiance(
      ATMOSPHERE, transmittance_texture, irradiance_texture, p,
      sun_direction, sky_irradiance);
  sky_irradiance *= SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;
  return sun_irradiance * SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
}

#define GetSolarRadiance GetSolarLuminance
#define GetSkyRadiance GetSkyLuminance
#define GetSkyRadianceToPoint GetSkyLuminanceToPoint
#define GetSunAndSkyIrradiance GetSunAndSkyIlluminance
#define GetSunAndSkyScalarIrradiance GetSunAndSkyScalarIlluminance
`,b2=new G(.2126,.7152,.0722),x2=[`solarIrradiance`,`sunAngularRadius`,`bottomRadius`,`topRadius`,`rayleighDensity`,`rayleighScattering`,`mieDensity`,`mieScattering`,`mieExtinction`,`miePhaseFunctionG`,`absorptionDensity`,`absorptionExtinction`,`groundAlbedo`,`muSMin`,`skyRadianceToLuminance`,`sunRadianceToLuminance`];function S2(e,t){if(t!=null)for(let n of x2){let r=t[n];r!=null&&(e[n]instanceof G?e[n].copy(r):e[n]=r)}}var C2=class{constructor(e,t,n,r,i){this.width=e,this.expTerm=t,this.expScale=n,this.linearTerm=r,this.constantTerm=i}toUniform(){return new K({width:this.width,exp_term:this.expTerm,exp_scale:this.expScale,linear_term:this.linearTerm,constant_term:this.constantTerm})}},w2=class{constructor(e){this.solarIrradiance=new G(1.474,1.8504,1.91198),this.sunAngularRadius=.004675,this.bottomRadius=636e4,this.topRadius=642e4,this.rayleighDensity=[new C2(0,0,0,0,0),new C2(0,1,-.125,0,0)],this.rayleighScattering=new G(.005802,.013558,.0331),this.mieDensity=[new C2(0,0,0,0,0),new C2(0,1,-.833333,0,0)],this.mieScattering=new G(.003996,.003996,.003996),this.mieExtinction=new G(.00444,.00444,.00444),this.miePhaseFunctionG=.8,this.absorptionDensity=[new C2(25,0,0,1/15,-2/3),new C2(0,0,0,-1/15,8/3)],this.absorptionExtinction=new G(65e-5,.001881,85e-6),this.groundAlbedo=new la().setScalar(.1),this.muSMin=Math.cos(_y(120)),this.sunRadianceToLuminance=new G(98242.786222,69954.398112,66475.012354),this.skyRadianceToLuminance=new G(114974.916437,71305.954816,65310.548555),this.sunRadianceToRelativeLuminance=new G,this.skyRadianceToRelativeLuminance=new G,S2(this,e);let t=b2.dot(this.sunRadianceToLuminance);this.sunRadianceToRelativeLuminance.copy(this.sunRadianceToLuminance).divideScalar(t),this.skyRadianceToRelativeLuminance.copy(this.skyRadianceToLuminance).divideScalar(t)}toUniform(){return new K({solar_irradiance:this.solarIrradiance,sun_angular_radius:this.sunAngularRadius,bottom_radius:this.bottomRadius*m2,top_radius:this.topRadius*m2,rayleigh_density:{layers:this.rayleighDensity.map(e=>e.toUniform().value)},rayleigh_scattering:this.rayleighScattering,mie_density:{layers:this.mieDensity.map(e=>e.toUniform().value)},mie_scattering:this.mieScattering,mie_extinction:this.mieExtinction,mie_phase_function_g:this.miePhaseFunctionG,absorption_density:{layers:this.absorptionDensity.map(e=>e.toUniform().value)},absorption_extinction:this.absorptionExtinction,ground_albedo:this.groundAlbedo,mu_s_min:this.muSMin})}};w2.DEFAULT=new w2;var T2=w2,E2=`precision highp sampler2DArray;

#include "core/depth"
#include "core/math"
#include "core/packing"
#include "core/transform"
#ifdef HAS_SHADOW
#include "core/raySphereIntersection"
#include "core/cascadedShadowMaps"
#include "core/interleavedGradientNoise"
#include "core/vogelDisk"
#endif // HAS_SHADOW

#include "bruneton/definitions"

uniform AtmosphereParameters ATMOSPHERE;
uniform vec3 SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
uniform vec3 SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;

uniform sampler2D transmittance_texture;
uniform sampler3D scattering_texture;
uniform sampler2D irradiance_texture;
uniform sampler3D single_mie_scattering_texture;
uniform sampler3D higher_order_scattering_texture;

#include "bruneton/common"
#include "bruneton/runtime"

uniform sampler2D normalBuffer;

uniform mat4 projectionMatrix;
uniform mat4 viewMatrix;
uniform mat4 inverseProjectionMatrix;
uniform mat4 inverseViewMatrix;
uniform float bottomRadius;
uniform mat4 worldToECEFMatrix;
uniform float geometricErrorCorrectionAmount;
uniform vec3 sunDirection;
uniform float cosSunAngularRadius;
uniform vec3 moonDirection;
uniform float moonAngularRadius;
uniform float lunarRadianceScale;
uniform float albedoScale;

#include "sky"

#ifdef HAS_LIGHTING_MASK
uniform sampler2D lightingMaskBuffer;
#endif // HAS_LIGHTING_MASK

// prettier-ignore
#define LIGHTING_MASK_CHANNEL_ LIGHTING_MASK_CHANNEL

#ifdef HAS_OVERLAY
uniform sampler2D overlayBuffer;
#endif // HAS_OVERLAY

#ifdef HAS_SHADOW
uniform sampler2DArray shadowBuffer;
uniform vec2 shadowIntervals[SHADOW_CASCADE_COUNT];
uniform mat4 shadowMatrices[SHADOW_CASCADE_COUNT];
uniform mat4 inverseShadowMatrices[SHADOW_CASCADE_COUNT];
uniform float shadowFar;
uniform float shadowTopHeight;
uniform float shadowRadius;
uniform sampler3D stbnTexture;
uniform int frame;
#endif // HAS_SHADOW

#ifdef HAS_SHADOW_LENGTH
uniform sampler2D shadowLengthBuffer;
#endif // HAS_SHADOW_LENGTH

varying vec3 vCameraPosition;
varying vec3 vRayDirection;
varying vec3 vGeometryAltitudeCorrection;
varying vec3 vEllipsoidRadiiSquared;

vec3 readNormal(const vec2 uv, out bool degenerate) {
  vec3 normal = texture(normalBuffer, uv).xyz;
  degenerate = normal == vec3(0.0);
  #ifdef OCT_ENCODED_NORMAL
  return unpackVec2ToNormal(normal.xy);
  #else // OCT_ENCODED_NORMAL
  return 2.0 * normal - 1.0;
  #endif // OCT_ENCODED_NORMAL
}

void correctGeometricError(inout vec3 positionECEF, inout vec3 normalECEF) {
  // TODO: The error is pronounced at the edge of the ellipsoid due to the
  // large difference between the sphere position and the unprojected position
  // at the current fragment. Calculating the sphere position from the fragment
  // UV may resolve this.

  // Correct way is slerp, but this will be small-angle interpolation anyways.
  vec3 sphereNormal = normalize(positionECEF / vEllipsoidRadiiSquared);
  vec3 spherePosition = ATMOSPHERE.bottom_radius * sphereNormal;
  normalECEF = mix(normalECEF, sphereNormal, geometricErrorCorrectionAmount);
  positionECEF = mix(positionECEF, spherePosition, geometricErrorCorrectionAmount);
}

#if defined(SUN_LIGHT) || defined(SKY_LIGHT)

vec3 getSunSkyIrradiance(
  const vec3 positionECEF,
  const vec3 normal,
  const vec3 inputColor,
  const float sunTransmittance
) {
  // Assume lambertian BRDF. If both SUN_LIGHT and SKY_LIGHT are not defined,
  // regard the inputColor as radiance at the texel.
  vec3 diffuse = inputColor * albedoScale * RECIPROCAL_PI;
  vec3 skyIrradiance;
  vec3 sunIrradiance = GetSunAndSkyIrradiance(positionECEF, normal, sunDirection, skyIrradiance);

  #ifdef HAS_SHADOW
  sunIrradiance *= sunTransmittance;
  #endif // HAS_SHADOW

  #if defined(SUN_LIGHT) && defined(SKY_LIGHT)
  return diffuse * (sunIrradiance + skyIrradiance);
  #elif defined(SUN_LIGHT)
  return diffuse * sunIrradiance;
  #elif defined(SKY_LIGHT)
  return diffuse * skyIrradiance;
  #endif // defined(SUN_LIGHT) && defined(SKY_LIGHT)
}

#endif // defined(SUN_LIGHT) || defined(SKY_LIGHT)

#if defined(TRANSMITTANCE) || defined(INSCATTER)

void applyTransmittanceInscatter(const vec3 positionECEF, float shadowLength, inout vec3 radiance) {
  vec3 transmittance;
  vec3 inscatter = GetSkyRadianceToPoint(
    vCameraPosition,
    positionECEF,
    shadowLength,
    sunDirection,
    transmittance
  );
  #ifdef TRANSMITTANCE
  radiance = radiance * transmittance;
  #endif // TRANSMITTANCE
  #ifdef INSCATTER
  radiance = radiance + inscatter;
  #endif // INSCATTER
}

#endif // defined(TRANSMITTANCE) || defined(INSCATTER)

#ifdef HAS_SHADOW

float getSTBN() {
  ivec3 size = textureSize(stbnTexture, 0);
  vec3 scale = 1.0 / vec3(size);
  return texture(stbnTexture, vec3(gl_FragCoord.xy, float(frame % size.z)) * scale).r;
}

vec2 getShadowUv(const vec3 worldPosition, const int cascadeIndex) {
  vec4 clip = shadowMatrices[cascadeIndex] * vec4(worldPosition, 1.0);
  clip /= clip.w;
  return clip.xy * 0.5 + 0.5;
}

float getDistanceToShadowTop(const vec3 positionECEF) {
  // Distance to the top of the shadows along the sun direction, which matches
  // the ray origin of BSM.
  return raySphereSecondIntersection(
    positionECEF / METER_TO_LENGTH_UNIT, // TODO: Make units consistent
    sunDirection,
    vec3(0.0),
    bottomRadius + shadowTopHeight
  );
}

float readShadowOpticalDepth(const vec2 uv, const float distanceToTop, const int cascadeIndex) {
  // r: frontDepth, g: meanExtinction, b: maxOpticalDepth, a: maxOpticalDepthTail
  vec4 shadow = texture(shadowBuffer, vec3(uv, float(cascadeIndex)));
  // Omit adding maxOpticalDepthTail to avoid pronounced aliasing. Ground
  // shadow will be attenuated by inscatter anyways.
  return min(shadow.b, shadow.g * max(0.0, distanceToTop - shadow.r));
}

float sampleShadowOpticalDepthPCF(
  const vec3 worldPosition,
  const float distanceToTop,
  const float radius,
  const int cascadeIndex
) {
  vec2 uv = getShadowUv(worldPosition, cascadeIndex);
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
    return 0.0;
  }

  vec2 texelSize = vec2(1.0) / vec2(textureSize(shadowBuffer, 0).xy);
  float sum = 0.0;
  vec2 offset;
  #pragma unroll_loop_start
  for (int i = 0; i < 16; ++i) {
    #if UNROLLED_LOOP_INDEX < SHADOW_SAMPLE_COUNT
    offset = vogelDisk(
      UNROLLED_LOOP_INDEX,
      SHADOW_SAMPLE_COUNT,
      interleavedGradientNoise(gl_FragCoord.xy) * PI2
    );
    sum += readShadowOpticalDepth(uv + offset * radius * texelSize, distanceToTop, cascadeIndex);
    #endif // UNROLLED_LOOP_INDEX < SHADOW_SAMPLE_COUNT
  }
  #pragma unroll_loop_end
  return sum / float(SHADOW_SAMPLE_COUNT);
}

float sampleShadowOpticalDepth(
  const vec3 worldPosition,
  const vec3 positionECEF,
  const float radius,
  const float jitter
) {
  float distanceToTop = getDistanceToShadowTop(positionECEF);
  if (distanceToTop <= 0.0) {
    return 0.0;
  }
  int cascadeIndex = getFadedCascadeIndex(
    viewMatrix,
    worldPosition,
    shadowIntervals,
    cameraNear,
    shadowFar,
    jitter
  );
  return cascadeIndex >= 0
    ? sampleShadowOpticalDepthPCF(worldPosition, distanceToTop, radius, cascadeIndex)
    : 0.0;
}

float getShadowRadius(const vec3 worldPosition) {
  vec4 clip = shadowMatrices[0] * vec4(worldPosition, 1.0);
  clip /= clip.w;

  // Offset by 1px in each direction in shadow's clip coordinates.
  vec2 shadowSize = vec2(textureSize(shadowBuffer, 0));
  vec3 offset = vec3(2.0 / shadowSize, 0.0);
  vec4 clipX = clip + offset.xzzz;
  vec4 clipY = clip + offset.zyzz;

  // Convert back to world space.
  vec4 worldX = inverseShadowMatrices[0] * clipX;
  vec4 worldY = inverseShadowMatrices[0] * clipY;

  // Project into the main camera's clip space.
  mat4 viewProjectionMatrix = projectionMatrix * viewMatrix;
  vec4 projected = viewProjectionMatrix * vec4(worldPosition, 1.0);
  vec4 projectedX = viewProjectionMatrix * worldX;
  vec4 projectedY = viewProjectionMatrix * worldY;
  projected /= projected.w;
  projectedX /= projectedX.w;
  projectedY /= projectedY.w;

  // Take the mean of pixel sizes.
  vec2 center = (projected.xy * 0.5 + 0.5) * resolution;
  vec2 offsetX = (projectedX.xy * 0.5 + 0.5) * resolution;
  vec2 offsetY = (projectedY.xy * 0.5 + 0.5) * resolution;
  float size = max(length(offsetX - center), length(offsetY - center));

  return remapClamped(size, 10.0, 50.0, 0.0, shadowRadius);
}

#endif // HAS_SHADOW

void mainImage(const vec4 inputColor, const vec2 uv, out vec4 outputColor) {
  #if defined(HAS_LIGHTING_MASK) && defined(DEBUG_SHOW_LIGHTING_MASK)
  outputColor.rgb = vec3(texture(lightingMaskBuffer, uv).LIGHTING_MASK_CHANNEL_);
  outputColor.a = 1.0;
  return;
  #endif // defined(HAS_LIGHTING_MASK) && defined(DEBUG_SHOW_LIGHTING_MASK)

  float shadowLength = 0.0;
  #ifdef HAS_SHADOW_LENGTH
  shadowLength = texture(shadowLengthBuffer, uv).r;
  #endif // HAS_SHADOW_LENGTH

  #ifdef HAS_OVERLAY
  vec4 overlay = texture(overlayBuffer, uv);
  if (overlay.a == 1.0) {
    outputColor = overlay;
    return;
  }
  #endif // HAS_OVERLAY

  vec3 rayDirection = normalize(vRayDirection);
  vec3 dRDdx = dFdx(rayDirection);
  vec3 dRDdy = dFdy(rayDirection);
  float fragmentAngle = length(dRDdx + dRDdy) / length(rayDirection);

  float depth = readDepthValue(depthBuffer, uv);
  if (depth >= 1.0 - 1e-8) {
    #ifdef SKY
    outputColor.rgb = getSkyRadiance(
      vCameraPosition,
      rayDirection,
      shadowLength,
      sunDirection,
      moonDirection,
      moonAngularRadius,
      lunarRadianceScale,
      fragmentAngle
    );
    outputColor.a = 1.0;
    #else // SKY
    outputColor = inputColor;
    #endif // SKY

    #ifdef HAS_OVERLAY
    outputColor.rgb = outputColor.rgb * (1.0 - overlay.a) + overlay.rgb;
    #endif // HAS_OVERLAY
    return;
  }
  depth = reverseLogDepth(depth, cameraNear, cameraFar);

  // Reconstruct position and normal in world space.
  vec3 viewPosition = screenToView(
    uv,
    depth,
    getViewZ(depth),
    projectionMatrix,
    inverseProjectionMatrix
  );
  vec3 worldPosition = (inverseViewMatrix * vec4(viewPosition, 1.0)).xyz;
  vec3 positionECEF = (worldToECEFMatrix * vec4(worldPosition, 1.0)).xyz;
  positionECEF = positionECEF * METER_TO_LENGTH_UNIT + vGeometryAltitudeCorrection;

  vec3 viewNormal;
  bool degenerateNormal = false;
  #ifdef RECONSTRUCT_NORMAL
  vec3 dVPdx = dFdx(viewPosition);
  vec3 dVPdy = dFdy(viewPosition);
  viewNormal = normalize(cross(dVPdx, dVPdy));
  #elif defined(HAS_NORMALS)
  viewNormal = readNormal(uv, degenerateNormal);
  #endif // defined(HAS_NORMALS)

  #if defined(RECONSTRUCT_NORMAL) || defined(HAS_NORMALS)
  vec3 worldNormal = (inverseViewMatrix * vec4(viewNormal, 0.0)).xyz;
  vec3 normalECEF = (worldToECEFMatrix * vec4(worldNormal, 0.0)).xyz;
  #else // defined(RECONSTRUCT_NORMAL) || defined(HAS_NORMALS)
  vec3 normalECEF = normalize(positionECEF);
  #endif // defined(RECONSTRUCT_NORMAL) || defined(HAS_NORMALS)

  #ifdef CORRECT_GEOMETRIC_ERROR
  correctGeometricError(positionECEF, normalECEF);
  #endif // CORRECT_GEOMETRIC_ERROR

  #ifdef HAS_SHADOW
  float stbn = getSTBN();
  float radius = getShadowRadius(worldPosition);
  float opticalDepth = sampleShadowOpticalDepth(worldPosition, positionECEF, radius, stbn);
  float sunTransmittance = exp(-opticalDepth);
  #else // HAS_SHADOW
  float sunTransmittance = 1.0;
  #endif // HAS_SHADOW

  vec3 radiance;
  #if defined(SUN_LIGHT) || defined(SKY_LIGHT)
  // WORKAROUND: When both post-process lighting and sky options are enabled,
  // stars have degenerate normals. We use this to disable irradiance, which is
  // irrelevant for them.
  if (!degenerateNormal) {
    radiance = getSunSkyIrradiance(positionECEF, normalECEF, inputColor.rgb, sunTransmittance);
  } else {
    radiance = inputColor.rgb;
  }
  #ifdef HAS_LIGHTING_MASK
  float lightingMask = texture(lightingMaskBuffer, uv).LIGHTING_MASK_CHANNEL_;
  radiance = mix(inputColor.rgb, radiance, lightingMask);
  #endif // HAS_LIGHTING_MASK
  #else // defined(SUN_LIGHT) || defined(SKY_LIGHT)
  radiance = inputColor.rgb;
  #endif // defined(SUN_LIGHT) || defined(SKY_LIGHT)

  #if defined(TRANSMITTANCE) || defined(INSCATTER)
  applyTransmittanceInscatter(positionECEF, shadowLength, radiance);
  #endif // defined(TRANSMITTANCE) || defined(INSCATTER)

  outputColor = vec4(radiance, inputColor.a);

  #ifdef HAS_OVERLAY
  outputColor.rgb = outputColor.rgb * (1.0 - overlay.a) + overlay.rgb;
  #endif // HAS_OVERLAY
}
`,e4=`uniform mat4 inverseViewMatrix;
uniform mat4 inverseProjectionMatrix;
uniform vec3 cameraPosition;
uniform mat4 worldToECEFMatrix;
uniform vec3 altitudeCorrection;
uniform float geometricErrorCorrectionAmount;
uniform vec3 ellipsoidRadii;

varying vec3 vCameraPosition;
varying vec3 vRayDirection;
varying vec3 vGeometryAltitudeCorrection;
varying vec3 vEllipsoidRadiiSquared;

void getCameraRay(out vec3 origin, out vec3 direction) {
  bool isPerspective = inverseProjectionMatrix[2][3] != 0.0; // 4th entry in the 3rd column

  if (isPerspective) {
    // Calculate the camera ray for a perspective camera.
    vec4 viewPosition = inverseProjectionMatrix * vec4(position, 1.0);
    vec4 worldDirection = inverseViewMatrix * vec4(viewPosition.xyz, 0.0);
    origin = cameraPosition;
    direction = worldDirection.xyz;
  } else {
    // Unprojected points to calculate direction.
    vec4 nearPoint = inverseProjectionMatrix * vec4(position.xy, -1.0, 1.0);
    vec4 farPoint = inverseProjectionMatrix * vec4(position.xy, -0.9, 1.0);
    nearPoint /= nearPoint.w;
    farPoint /= farPoint.w;

    // Calculate world values.
    vec4 worldDirection = inverseViewMatrix * vec4(farPoint.xyz - nearPoint.xyz, 0.0);
    vec4 worldOrigin = inverseViewMatrix * nearPoint;

    // Outputs
    direction = worldDirection.xyz;
    origin = worldOrigin.xyz;
  }
}

void mainSupport() {
  vec3 direction, origin;
  getCameraRay(origin, direction);

  vec3 cameraPositionECEF = (worldToECEFMatrix * vec4(origin, 1.0)).xyz;
  vCameraPosition = (cameraPositionECEF + altitudeCorrection) * METER_TO_LENGTH_UNIT;
  vRayDirection = (worldToECEFMatrix * vec4(direction, 0.0)).xyz;

  vGeometryAltitudeCorrection = altitudeCorrection * METER_TO_LENGTH_UNIT;
  // Gradually turn off the altitude correction on geometries as the geometric
  // error correction takes effect, because that on the ideal sphere will be
  // over corrected.
  // See: https://github.com/takram-design-engineering/three-geospatial/pull/23#issuecomment-2542914656
  #ifdef CORRECT_GEOMETRIC_ERROR
  vGeometryAltitudeCorrection *= 1.0 - geometricErrorCorrectionAmount;
  #endif // CORRECT_GEOMETRIC_ERROR

  vec3 radii = ellipsoidRadii * METER_TO_LENGTH_UNIT;
  vEllipsoidRadiiSquared = radii * radii;
}
`,t4=`vec3 getLunarRadiance(const float moonAngularRadius) {
  // Not a physical number but the order of 10^-6 relative to the sun may fit.
  vec3 radiance =
    ATMOSPHERE.solar_irradiance *
    0.000002 /
    (PI * moonAngularRadius * moonAngularRadius) *
    SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
  return radiance;
}

float intersectSphere(const vec3 ray, const vec3 point, const float radius) {
  vec3 P = -point;
  float PoR = dot(P, ray);
  float D = dot(P, P) - radius * radius;
  return -PoR - sqrt(PoR * PoR - D);
}

float orenNayarDiffuse(const vec3 L, const vec3 V, const vec3 N) {
  float NoL = dot(N, L);
  float NoV = dot(N, V);
  float s = dot(L, V) - NoL * NoV;
  float t = mix(1.0, max(NoL, NoV), step(0.0, s));
  return max(0.0, NoL) * (0.62406015 + 0.41284404 * s / t);
}

vec3 getSkyRadiance(
  const vec3 cameraPosition,
  const vec3 rayDirection,
  const float shadowLength,
  const vec3 sunDirection,
  const vec3 moonDirection,
  const float moonAngularRadius,
  const float lunarRadianceScale,
  const float fragmentAngle
) {
  vec3 transmittance;
  vec3 radiance = GetSkyRadiance(
    cameraPosition,
    rayDirection,
    shadowLength,
    sunDirection,
    transmittance
  );

  // Rendering celestial objects without perspective doesn't make sense.
  #ifdef PERSPECTIVE_CAMERA

  #ifdef SUN
  float viewDotSun = dot(rayDirection, sunDirection);
  if (viewDotSun > cosSunAngularRadius) {
    float angle = acos(clamp(viewDotSun, -1.0, 1.0));
    float antialias = smoothstep(
      ATMOSPHERE.sun_angular_radius,
      ATMOSPHERE.sun_angular_radius - fragmentAngle,
      angle
    );
    radiance += transmittance * GetSolarRadiance() * antialias;
  }
  #endif // SUN

  #ifdef MOON
  float intersection = intersectSphere(rayDirection, moonDirection, moonAngularRadius);
  if (intersection > 0.0) {
    vec3 normal = normalize(moonDirection - rayDirection * intersection);
    float diffuse = orenNayarDiffuse(-sunDirection, rayDirection, normal);
    float viewDotMoon = dot(rayDirection, moonDirection);
    float angle = acos(clamp(viewDotMoon, -1.0, 1.0));
    float antialias = smoothstep(moonAngularRadius, moonAngularRadius - fragmentAngle, angle);
    radiance +=
      transmittance *
      getLunarRadiance(moonAngularRadius) *
      lunarRadianceScale *
      diffuse *
      antialias;
  }
  #endif // MOON

  #endif // PERSPECTIVE_CAMERA

  return radiance;
}
`,n4=Object.defineProperty,r4=(e,t,n,r)=>{for(var i=void 0,a=e.length-1,o;a>=0;a--)(o=e[a])&&(i=o(t,n,i)||i);return i&&n4(t,n,i),i},i4=new G,a4=new G,o4=new wh,s4={blendFunction:ah.NORMAL,octEncodedNormal:!1,reconstructNormal:!1,ellipsoid:bh.WGS84,correctAltitude:!0,correctGeometricError:!0,sunLight:!1,skyLight:!1,transmittance:!0,inscatter:!0,albedoScale:1,sky:!1,sun:!0,moon:!0,moonAngularRadius:.0045,lunarRadianceScale:1,ground:!0},c4=class extends ch{constructor(e=new Cn,t,n=T2.DEFAULT){let{blendFunction:r,normalBuffer:i=null,octEncodedNormal:a,reconstructNormal:o,irradianceTexture:s=null,scatteringTexture:c=null,transmittanceTexture:l=null,singleMieScatteringTexture:u=null,higherOrderScatteringTexture:d=null,ellipsoid:f,correctAltitude:p,correctGeometricError:m,sunDirection:h,sunLight:g,skyLight:_,transmittance:v,inscatter:y,albedoScale:b,sky:x,sun:S,moon:C,moonDirection:w,moonAngularRadius:T,lunarRadianceScale:E,ground:D}={...s4,...t};super(`AerialPerspectiveEffect`,i2(wy(E2,{core:{depth:o2,packing:l2,math:c2,transform:d2,raySphereIntersection:u2,cascadedShadowMaps:a2,interleavedGradientNoise:s2,vogelDisk:f2},bruneton:{common:_2,definitions:v2,runtime:y2},sky:t4})),{blendFunction:r,vertexShader:e4,attributes:ih.DEPTH,uniforms:new Map(Object.entries({normalBuffer:new K(i),projectionMatrix:new K(new W),viewMatrix:new K(new W),inverseProjectionMatrix:new K(new W),inverseViewMatrix:new K(new W),cameraPosition:new K(new G),bottomRadius:new K(n.bottomRadius),ellipsoidRadii:new K(new G),worldToECEFMatrix:new K(new W),altitudeCorrection:new K(new G),geometricErrorCorrectionAmount:new K(0),sunDirection:new K(h?.clone()??new G),cosSunAngularRadius:new K(n.sunAngularRadius),albedoScale:new K(b),moonDirection:new K(w?.clone()??new G),moonAngularRadius:new K(T),lunarRadianceScale:new K(E),overlayBuffer:new K(null),shadowBuffer:new K(null),shadowMapSize:new K(new wn),shadowIntervals:new K([]),shadowMatrices:new K([]),inverseShadowMatrices:new K([]),shadowFar:new K(0),shadowTopHeight:new K(0),shadowRadius:new K(3),stbnTexture:new K(null),frame:new K(0),shadowLengthBuffer:new K(null),lightingMaskBuffer:new K(null),ATMOSPHERE:n.toUniform(),SUN_SPECTRAL_RADIANCE_TO_LUMINANCE:new K(n.sunRadianceToRelativeLuminance),SKY_SPECTRAL_RADIANCE_TO_LUMINANCE:new K(n.skyRadianceToRelativeLuminance),irradiance_texture:new K(s),scattering_texture:new K(c),transmittance_texture:new K(l),single_mie_scattering_texture:new K(null),higher_order_scattering_texture:new K(null)})),defines:new Map([[`TRANSMITTANCE_TEXTURE_WIDTH`,256 .toFixed(0)],[`TRANSMITTANCE_TEXTURE_HEIGHT`,64 .toFixed(0)],[`SCATTERING_TEXTURE_R_SIZE`,32 .toFixed(0)],[`SCATTERING_TEXTURE_MU_SIZE`,128 .toFixed(0)],[`SCATTERING_TEXTURE_MU_S_SIZE`,32 .toFixed(0)],[`SCATTERING_TEXTURE_NU_SIZE`,8 .toFixed(0)],[`IRRADIANCE_TEXTURE_WIDTH`,64 .toFixed(0)],[`IRRADIANCE_TEXTURE_HEIGHT`,16 .toFixed(0)],[`METER_TO_LENGTH_UNIT`,m2.toFixed(7)]])}),this.camera=e,this.atmosphere=n,this.overlay=null,this.shadow=null,this.shadowLength=null,this.lightingMask=null,this.hasNormals=!1,this.combinedScatteringTextures=!1,this.hasHigherOrderScatteringTexture=!1,this.shadowSampleCount=8,this.octEncodedNormal=a,this.reconstructNormal=o,this.singleMieScatteringTexture=u,this.higherOrderScatteringTexture=d,this.ellipsoid=f,this.correctAltitude=p,this.correctGeometricError=m,this.sunLight=g,this.skyLight=_,this.transmittance=v,this.inscatter=y,this.sky=x,this.sun=S,this.moon=C,this.ground=D}get mainCamera(){return this.camera}set mainCamera(e){this.camera=e}copyCameraSettings(e){let{projectionMatrix:t,matrixWorldInverse:n,projectionMatrixInverse:r,matrixWorld:i}=e,a=this.uniforms;a.get(`projectionMatrix`).value.copy(t),a.get(`viewMatrix`).value.copy(n),a.get(`inverseProjectionMatrix`).value.copy(r),a.get(`inverseViewMatrix`).value.copy(i);let o=e.getWorldPosition(a.get(`cameraPosition`).value),s=a.get(`worldToECEFMatrix`).value,c=i4.copy(o).applyMatrix4(s);try{let e=o4.setFromECEF(c).height,n=a4.set(0,this.ellipsoid.maximumRadius,-Math.max(0,e)).applyMatrix4(t);a.get(`geometricErrorCorrectionAmount`).value=yy(vy(n.y,41.5,13.8,0,1))}catch{return}let l=a.get(`altitudeCorrection`);this.correctAltitude?g2(c,this.atmosphere.bottomRadius,this.ellipsoid,l.value):l.value.setScalar(0)}updateOverlay(){let e=!1,{uniforms:t,defines:n,overlay:r}=this,i=n.has(`HAS_OVERLAY`),a=r!=null;return a!==i&&(a?n.set(`HAS_OVERLAY`,`1`):(n.delete(`HAS_OVERLAY`),t.get(`overlayBuffer`).value=null),e=!0),a&&(t.get(`overlayBuffer`).value=r.map),e}updateShadow(){let e=!1,{uniforms:t,defines:n,shadow:r}=this,i=n.has(`HAS_SHADOW`),a=r!=null;return a!==i&&(a?n.set(`HAS_SHADOW`,`1`):(n.delete(`HAS_SHADOW`),t.get(`shadowBuffer`).value=null),e=!0),a&&(n.get(`SHADOW_CASCADE_COUNT`)!==`${r.cascadeCount}`&&(n.set(`SHADOW_CASCADE_COUNT`,r.cascadeCount.toFixed(0)),e=!0),t.get(`shadowBuffer`).value=r.map,t.get(`shadowMapSize`).value=r.mapSize,t.get(`shadowIntervals`).value=r.intervals,t.get(`shadowMatrices`).value=r.matrices,t.get(`inverseShadowMatrices`).value=r.inverseMatrices,t.get(`shadowFar`).value=r.far,t.get(`shadowTopHeight`).value=r.topHeight),e}updateShadowLength(){let e=!1,{uniforms:t,defines:n,shadowLength:r}=this,i=n.has(`HAS_SHADOW_LENGTH`),a=r!=null;return a!==i&&(a?n.set(`HAS_SHADOW_LENGTH`,`1`):(n.delete(`HAS_SHADOW_LENGTH`),t.get(`shadowLengthBuffer`).value=null),e=!0),a&&(t.get(`shadowLengthBuffer`).value=r.map),e}updateLightingMask(){let e=!1,{uniforms:t,defines:n,lightingMask:r}=this,i=n.has(`HAS_LIGHTING_MASK`),a=r!=null;if(a!==i&&(a?n.set(`HAS_LIGHTING_MASK`,`1`):(n.delete(`HAS_LIGHTING_MASK`),t.get(`lightingMaskBuffer`).value=null),e=!0),a){t.get(`lightingMaskBuffer`).value=r.map;let i=n.get(`LIGHTING_MASK_CHANNEL`),a=r.channel;a!==i&&(/^[rgba]$/.test(a)?(n.set(`LIGHTING_MASK_CHANNEL`,a),e=!0):console.error(`Expression validation failed: ${a}`))}return e}update(e,t,n){this.copyCameraSettings(this.camera);let r=!1;r||=this.updateOverlay(),r||=this.updateShadow(),r||=this.updateShadowLength(),(r||=this.updateLightingMask())&&this.setChanged(),++this.uniforms.get(`frame`).value}get normalBuffer(){return this.uniforms.get(`normalBuffer`).value}set normalBuffer(e){this.uniforms.get(`normalBuffer`).value=e,this.hasNormals=e!=null}get irradianceTexture(){return this.uniforms.get(`irradiance_texture`).value}set irradianceTexture(e){this.uniforms.get(`irradiance_texture`).value=e}get scatteringTexture(){return this.uniforms.get(`scattering_texture`).value}set scatteringTexture(e){this.uniforms.get(`scattering_texture`).value=e}get transmittanceTexture(){return this.uniforms.get(`transmittance_texture`).value}set transmittanceTexture(e){this.uniforms.get(`transmittance_texture`).value=e}get singleMieScatteringTexture(){return this.uniforms.get(`single_mie_scattering_texture`).value}set singleMieScatteringTexture(e){this.uniforms.get(`single_mie_scattering_texture`).value=e,this.combinedScatteringTextures=e==null}get higherOrderScatteringTexture(){return this.uniforms.get(`higher_order_scattering_texture`).value}set higherOrderScatteringTexture(e){this.uniforms.get(`higher_order_scattering_texture`).value=e,this.hasHigherOrderScatteringTexture=e!=null}get ellipsoid(){return this._ellipsoid}set ellipsoid(e){this._ellipsoid=e,this.uniforms.get(`ellipsoidRadii`).value.copy(e.radii)}get worldToECEFMatrix(){return this.uniforms.get(`worldToECEFMatrix`).value}get sunDirection(){return this.uniforms.get(`sunDirection`).value}get sunAngularRadius(){return this.uniforms.get(`ATMOSPHERE`).value.sun_angular_radius}set sunAngularRadius(e){this.uniforms.get(`ATMOSPHERE`).value.sun_angular_radius=e,this.uniforms.get(`cosSunAngularRadius`).value=Math.cos(e)}get albedoScale(){return this.uniforms.get(`albedoScale`).value}set albedoScale(e){this.uniforms.get(`albedoScale`).value=e}get moonDirection(){return this.uniforms.get(`moonDirection`).value}get moonAngularRadius(){return this.uniforms.get(`moonAngularRadius`).value}set moonAngularRadius(e){this.uniforms.get(`moonAngularRadius`).value=e}get lunarRadianceScale(){return this.uniforms.get(`lunarRadianceScale`).value}set lunarRadianceScale(e){this.uniforms.get(`lunarRadianceScale`).value=e}get stbnTexture(){return this.uniforms.get(`stbnTexture`).value}set stbnTexture(e){this.uniforms.get(`stbnTexture`).value=e}get shadowRadius(){return this.uniforms.get(`shadowRadius`).value}set shadowRadius(e){this.uniforms.get(`shadowRadius`).value=e}};r4([by(`OCT_ENCODED_NORMAL`)],c4.prototype,`octEncodedNormal`),r4([by(`RECONSTRUCT_NORMAL`)],c4.prototype,`reconstructNormal`),r4([by(`HAS_NORMALS`)],c4.prototype,`hasNormals`),r4([by(`COMBINED_SCATTERING_TEXTURES`)],c4.prototype,`combinedScatteringTextures`),r4([by(`HAS_HIGHER_ORDER_SCATTERING_TEXTURE`)],c4.prototype,`hasHigherOrderScatteringTexture`),r4([by(`CORRECT_GEOMETRIC_ERROR`)],c4.prototype,`correctGeometricError`),r4([by(`SUN_LIGHT`)],c4.prototype,`sunLight`),r4([by(`SKY_LIGHT`)],c4.prototype,`skyLight`),r4([by(`TRANSMITTANCE`)],c4.prototype,`transmittance`),r4([by(`INSCATTER`)],c4.prototype,`inscatter`),r4([by(`SKY`)],c4.prototype,`sky`),r4([by(`SUN`)],c4.prototype,`sun`),r4([by(`MOON`)],c4.prototype,`moon`),r4([by(`GROUND`)],c4.prototype,`ground`),r4([function(e,{min:t=-(2**53-1),max:n=2**53-1}={}){return(r,i)=>{r instanceof u?Object.defineProperty(r,i,{enumerable:!0,get(){let t=this.defines?.[e];return t==null?0:xy(t)},set(r){r!==this[i]&&(this.defines??={},this.defines[e]=gy(r,t,n).toFixed(0),this.needsUpdate=!0)}}):Object.defineProperty(r,i,{enumerable:!0,get(){let t=this.defines.get(e);return t==null?0:xy(t)},set(r){r!==this[i]&&(this.defines.set(e,gy(r,t,n).toFixed(0)),this.setChanged())}})}}(`SHADOW_SAMPLE_COUNT`,{min:1,max:16})],c4.prototype,`shadowSampleCount`);var l4=Object.defineProperty,u4=(e,t,n,r)=>{for(var i=void 0,a=e.length-1,o;a>=0;a--)(o=e[a])&&(i=o(t,n,i)||i);return i&&l4(t,n,i),i},d4=new G;function f4(e,t){let n=``,r=``;for(let e=1;e<t;++e)n+=`layout(location = ${e}) out float renderTarget${e};
`,r+=`renderTarget${e} = 0.0;
`;return e.replace(`#include <mrt_layout>`,n).replace(`#include <mrt_output>`,r)}var p4={ellipsoid:bh.WGS84,correctAltitude:!0,renderTargetCount:1},m4=class extends mn{constructor(e,t=T2.DEFAULT){let{irradianceTexture:n=null,scatteringTexture:r=null,transmittanceTexture:i=null,singleMieScatteringTexture:a=null,higherOrderScatteringTexture:o=null,ellipsoid:s,correctAltitude:c,sunDirection:l,sunAngularRadius:u,renderTargetCount:d,...f}={...p4,...e};super({toneMapped:!1,depthWrite:!1,depthTest:!1,...f,uniforms:{cameraPosition:new K(new G),worldToECEFMatrix:new K(new W),altitudeCorrection:new K(new G),sunDirection:new K(l?.clone()??new G),cosSunAngularRadius:new K(t.sunAngularRadius),ATMOSPHERE:t.toUniform(),SUN_SPECTRAL_RADIANCE_TO_LUMINANCE:new K(t.sunRadianceToRelativeLuminance),SKY_SPECTRAL_RADIANCE_TO_LUMINANCE:new K(t.skyRadianceToRelativeLuminance),irradiance_texture:new K(n),scattering_texture:new K(r),transmittance_texture:new K(i),single_mie_scattering_texture:new K(null),higher_order_scattering_texture:new K(null),...f.uniforms},defines:{PI:`${Math.PI}`,TRANSMITTANCE_TEXTURE_WIDTH:256 .toFixed(0),TRANSMITTANCE_TEXTURE_HEIGHT:64 .toFixed(0),SCATTERING_TEXTURE_R_SIZE:32 .toFixed(0),SCATTERING_TEXTURE_MU_SIZE:128 .toFixed(0),SCATTERING_TEXTURE_MU_S_SIZE:32 .toFixed(0),SCATTERING_TEXTURE_NU_SIZE:8 .toFixed(0),IRRADIANCE_TEXTURE_WIDTH:64 .toFixed(0),IRRADIANCE_TEXTURE_HEIGHT:16 .toFixed(0),METER_TO_LENGTH_UNIT:m2.toFixed(7),...f.defines}}),this.atmosphere=t,this.combinedScatteringTextures=!1,this.hasHigherOrderScatteringTexture=!1,this.singleMieScatteringTexture=a,this.higherOrderScatteringTexture=o,this.ellipsoid=s,this.correctAltitude=c,u!=null&&(this.sunAngularRadius=u),this.renderTargetCount=d}copyCameraSettings(e){let t=this.uniforms,n=e.getWorldPosition(t.cameraPosition.value),r=d4.copy(n).applyMatrix4(t.worldToECEFMatrix.value),i=t.altitudeCorrection.value;this.correctAltitude?g2(r,this.atmosphere.bottomRadius,this.ellipsoid,i):i.setScalar(0)}onBeforeCompile(e,t){e.fragmentShader=f4(e.fragmentShader,this.renderTargetCount)}onBeforeRender(e,t,n,r,i,a){this.copyCameraSettings(n)}get irradianceTexture(){return this.uniforms.irradiance_texture.value}set irradianceTexture(e){this.uniforms.irradiance_texture.value=e}get scatteringTexture(){return this.uniforms.scattering_texture.value}set scatteringTexture(e){this.uniforms.scattering_texture.value=e}get transmittanceTexture(){return this.uniforms.transmittance_texture.value}set transmittanceTexture(e){this.uniforms.transmittance_texture.value=e}get singleMieScatteringTexture(){return this.uniforms.single_mie_scattering_texture.value}set singleMieScatteringTexture(e){this.uniforms.single_mie_scattering_texture.value=e,this.combinedScatteringTextures=e==null}get higherOrderScatteringTexture(){return this.uniforms.higher_order_scattering_texture.value}set higherOrderScatteringTexture(e){this.uniforms.higher_order_scattering_texture.value=e,this.hasHigherOrderScatteringTexture=e!=null}get worldToECEFMatrix(){return this.uniforms.worldToECEFMatrix.value}get sunDirection(){return this.uniforms.sunDirection.value}get sunAngularRadius(){return this.uniforms.ATMOSPHERE.value.sun_angular_radius}set sunAngularRadius(e){this.uniforms.ATMOSPHERE.value.sun_angular_radius=e,this.uniforms.cosSunAngularRadius.value=Math.cos(e)}get renderTargetCount(){return this._renderTargetCount}set renderTargetCount(e){e!==this.renderTargetCount&&(this._renderTargetCount=e,this.needsUpdate=!0)}};u4([by(`COMBINED_SCATTERING_TEXTURES`)],m4.prototype,`combinedScatteringTextures`),u4([by(`HAS_HIGHER_ORDER_SCATTERING_TEXTURE`)],m4.prototype,`hasHigherOrderScatteringTexture`);var h4;{let e=h4||={};e.Sun=`Sun`,e.Moon=`Moon`,e.Mercury=`Mercury`,e.Venus=`Venus`,e.Earth=`Earth`,e.Mars=`Mars`,e.Jupiter=`Jupiter`,e.Saturn=`Saturn`,e.Uranus=`Uranus`,e.Neptune=`Neptune`,e.Pluto=`Pluto`,e.SSB=`SSB`,e.EMB=`EMB`,e.Star1=`Star1`,e.Star2=`Star2`,e.Star3=`Star3`,e.Star4=`Star4`,e.Star5=`Star5`,e.Star6=`Star6`,e.Star7=`Star7`,e.Star8=`Star8`}h4.Star1,h4.Star2,h4.Star3,h4.Star4,h4.Star5,h4.Star6,h4.Star7,h4.Star8;var g4;{let e=g4||={};e[e.From2000=0]=`From2000`,e[e.Into2000=1]=`Into2000`}var _4;{let e=_4||={};e[e.Pericenter=0]=`Pericenter`,e[e.Apocenter=1]=`Apocenter`}var v4;{let e=v4||={};e.Penumbral=`penumbral`,e.Partial=`partial`,e.Annular=`annular`,e.Total=`total`}var y4;{let e=y4||={};e[e.Invalid=0]=`Invalid`,e[e.Ascending=1]=`Ascending`,e[e.Descending=-1]=`Descending`}function b4(e){return Math.sqrt(Math.max(e,0))}function x4(e,t){return .5/t+e*(1-1/t)}var S4=new G,C4=new G,w4=new G,T4=new WeakMap;function E4(e){e.image;let t=fy(e.image.data)?e.image.data:fy(e.userData.imageData)?e.userData.imageData:void 0;if(e.type===1016&&t instanceof Uint16Array){let e=T4.get(t.buffer);e==null?(t=new ly(t.buffer),T4.set(t.buffer,t)):t=e}return t}function e3(e,t,n){let r=t*4;return n.set(e[r],e[r+1],e[r+2])}function t3(e,t,n){let r=E4(e);if(r==null)return n.setScalar(0);e.image;let{width:i,height:a}=e.image,o=gy(t.x,0,1)*(i-1),s=gy(t.y,0,1)*(a-1),c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l,f=u,p=d,m=c%i,h=(m+1)%i,g=l%a,_=(g+1)%a,v=e3(r,g*i+m,S4),y=e3(r,g*i+h,C4),b=v.lerp(y,f),x=e3(r,_*i+m,C4),S=e3(r,_*i+h,w4),C=x.lerp(S,f);return n.copy(b.lerp(C,p))}function n3(e,t,n,r){let{topRadius:i,bottomRadius:a}=e,o=Math.sqrt(i**2-a**2),s=b4(t**2-a**2),c=function(e,t,n){let{topRadius:r}=e,i=t**2*(n**2-1)+r**2;return function(e){return Math.max(e,0)}(-t*n+b4(i))}(e,t,n),l=i-t,u=s+o,d=(c-l)/(u-l),f=s/o;return r.set(x4(d,256),x4(f,64))}var r3=new G,i3=new G,a3=new wn;function o3(e,t,n,r=new la,{ellipsoid:i=bh.WGS84,correctAltitude:a=!0}={},o=T2.DEFAULT){let s=r3.copy(t);if(a){let e=i.projectOnSurface(t,i3);e!=null&&s.sub(i.getOsculatingSphereCenter(e,o.bottomRadius,i3))}let c=i3,l=s.length(),u=s.dot(n),{topRadius:d}=o,f=-u-Math.sqrt(u**2-l**2+d**2);if(f>0&&(l=d,u+=f),l>d)c.set(1,1,1);else{let t=u/l;(function(e,t,n){let{bottomRadius:r}=e;return n<0&&t**2*(n**2-1)+r**2>=0})(o,l,t)?c.setScalar(0):t3(e,n3(o,l,t,a3),c)}let p=c.multiply(o.solarIrradiance).multiply(o.sunRadianceToRelativeLuminance);return r.setFromVector3(p)}function s3({topRadius:e,bottomRadius:t},n,r,i){let a=(n-t)/(e-t),o=r*.5+.5;return i.set(x4(o,64),x4(a,16))}var c3=1/Math.sqrt(Math.PI),l3=Math.sqrt(3)/(2*Math.sqrt(Math.PI)),u3=new G,d3=new G,f3=new wn,p3=new A,m3={ellipsoid:bh.WGS84,correctAltitude:!0},h3=class extends ce{constructor(e,t=T2.DEFAULT){super(),this.atmosphere=t,this.worldToECEFMatrix=new W;let{irradianceTexture:n=null,ellipsoid:r,correctAltitude:i,sunDirection:a}={...m3,...e};this.irradianceTexture=n,this.ellipsoid=r,this.correctAltitude=i,this.sunDirection=a?.clone()??new G}update(){if(this.irradianceTexture==null)return;let e=this.worldToECEFMatrix,t=p3.setFromMatrix4(e).transpose(),n=this.getWorldPosition(u3).applyMatrix4(e);if(this.correctAltitude){let e=this.ellipsoid.projectOnSurface(n,d3);e!=null&&n.add(g2(e,this.atmosphere.bottomRadius,this.ellipsoid,d3))}let r=n.length(),i=n.dot(this.sunDirection)/r,a=s3(this.atmosphere,r,i,f3),o=t3(this.irradianceTexture,a,d3);o.multiply(this.atmosphere.skyRadianceToRelativeLuminance);let s=this.ellipsoid.getSurfaceNormal(n).applyMatrix3(t),c=this.sh.coefficients;c[0].copy(o).multiplyScalar(c3),c[1].copy(o).multiplyScalar(l3*s.y),c[2].copy(o).multiplyScalar(l3*s.z),c[3].copy(o).multiplyScalar(l3*s.x)}},g3=`precision highp float;
precision highp sampler3D;

#define RECIPROCAL_PI 0.3183098861837907

#include "core/raySphereIntersection"

#include "bruneton/definitions"

uniform AtmosphereParameters ATMOSPHERE;
uniform vec3 SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
uniform vec3 SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;

uniform sampler2D transmittance_texture;
uniform sampler3D scattering_texture;
uniform sampler2D irradiance_texture;
uniform sampler3D single_mie_scattering_texture;
uniform sampler3D higher_order_scattering_texture;

#include "bruneton/common"
#include "bruneton/runtime"

uniform vec3 sunDirection;
uniform float cosSunAngularRadius;
uniform vec3 moonDirection;
uniform float moonAngularRadius;
uniform float lunarRadianceScale;
uniform vec3 groundAlbedo;

#include "sky"

#ifdef HAS_SHADOW_LENGTH
uniform sampler2D shadowLengthBuffer;
#endif // HAS_SHADOW_LENGTH

in vec2 vUv;
in vec3 vCameraPosition;
in vec3 vRayDirection;

layout(location = 0) out vec4 outputColor;

#include <mrt_layout>

void main() {
  float shadowLength = 0.0;
  #ifdef HAS_SHADOW_LENGTH
  shadowLength = texture(shadowLengthBuffer, vUv).r;
  #endif // HAS_SHADOW_LENGTH

  vec3 cameraPosition = vCameraPosition;
  vec3 rayDirection = normalize(vRayDirection);
  vec3 dRDdx = dFdx(rayDirection);
  vec3 dRDdy = dFdy(rayDirection);
  float fragmentAngle = length(dRDdx + dRDdy) / length(rayDirection);

  #ifdef GROUND_ALBEDO

  float r = length(cameraPosition);
  float mu = dot(cameraPosition, rayDirection) / r;
  bool intersectsGround = RayIntersectsGround(ATMOSPHERE, r, mu);
  if (intersectsGround) {
    float distanceToGround = raySphereFirstIntersection(
      cameraPosition,
      rayDirection,
      ATMOSPHERE.bottom_radius
    );
    vec3 groundPosition = rayDirection * distanceToGround + cameraPosition;
    vec3 surfaceNormal = normalize(groundPosition);
    vec3 skyIrradiance;
    vec3 sunIrradiance = GetSunAndSkyIrradiance(
      cameraPosition,
      surfaceNormal,
      sunDirection,
      skyIrradiance
    );
    vec3 transmittance;
    vec3 inscatter = GetSkyRadianceToPoint(
      cameraPosition,
      ATMOSPHERE.bottom_radius * surfaceNormal,
      shadowLength,
      sunDirection,
      transmittance
    );
    vec3 radiance = groundAlbedo * RECIPROCAL_PI * (sunIrradiance + skyIrradiance);
    outputColor.rgb = radiance * transmittance + inscatter;
  } else {
    outputColor.rgb = getSkyRadiance(
      cameraPosition,
      rayDirection,
      shadowLength,
      sunDirection,
      moonDirection,
      moonAngularRadius,
      lunarRadianceScale,
      fragmentAngle
    );
  }

  #else // GROUND_ALBEDO

  outputColor.rgb = getSkyRadiance(
    cameraPosition,
    rayDirection,
    shadowLength,
    sunDirection,
    moonDirection,
    moonAngularRadius,
    lunarRadianceScale,
    fragmentAngle
  );

  #endif // GROUND_ALBEDO

  outputColor.a = 1.0;

  #include <mrt_output>
}
`,_3=`precision highp float;
precision highp sampler3D;

uniform mat4 inverseProjectionMatrix;
uniform mat4 inverseViewMatrix;
uniform vec3 cameraPosition;
uniform mat4 worldToECEFMatrix;
uniform vec3 altitudeCorrection;

layout(location = 0) in vec3 position;

out vec2 vUv;
out vec3 vCameraPosition;
out vec3 vRayDirection;

void getCameraRay(out vec3 origin, out vec3 direction) {
  bool isPerspective = inverseProjectionMatrix[2][3] != 0.0; // 4th entry in the 3rd column

  if (isPerspective) {
    // Calculate the camera ray for a perspective camera.
    vec4 viewPosition = inverseProjectionMatrix * vec4(position, 1.0);
    vec4 worldDirection = inverseViewMatrix * vec4(viewPosition.xyz, 0.0);
    origin = cameraPosition;
    direction = worldDirection.xyz;
  } else {
    // Unprojected points to calculate direction.
    vec4 nearPoint = inverseProjectionMatrix * vec4(position.xy, -1.0, 1.0);
    vec4 farPoint = inverseProjectionMatrix * vec4(position.xy, -0.9, 1.0);
    nearPoint /= nearPoint.w;
    farPoint /= farPoint.w;

    // Calculate world values
    vec4 worldDirection = inverseViewMatrix * vec4(farPoint.xyz - nearPoint.xyz, 0.0);
    vec4 worldOrigin = inverseViewMatrix * nearPoint;

    // Outputs
    direction = worldDirection.xyz;
    origin = worldOrigin.xyz;
  }
}

void main() {
  vUv = position.xy * 0.5 + 0.5;

  vec3 direction, origin;
  getCameraRay(origin, direction);

  vec3 cameraPositionECEF = (worldToECEFMatrix * vec4(origin, 1.0)).xyz;
  vCameraPosition = (cameraPositionECEF + altitudeCorrection) * METER_TO_LENGTH_UNIT;
  vRayDirection = (worldToECEFMatrix * vec4(direction, 0.0)).xyz;

  gl_Position = vec4(position.xy, 1.0, 1.0);
}
`,v3=Object.defineProperty,y3=(e,t,n,r)=>{for(var i=void 0,a=e.length-1,o;a>=0;a--)(o=e[a])&&(i=o(t,n,i)||i);return i&&v3(t,n,i),i},b3={...p4,sun:!0,moon:!0,moonAngularRadius:.0045,lunarRadianceScale:1,ground:!0,groundAlbedo:new la(0)},x3=class extends m4{constructor(e){let{sun:t,moon:n,moonDirection:r,moonAngularRadius:i,lunarRadianceScale:a,ground:o,groundAlbedo:s,...c}={...b3,...e};super({name:`SkyMaterial`,glslVersion:gr,vertexShader:_3,fragmentShader:wy(g3,{core:{raySphereIntersection:u2},bruneton:{common:_2,definitions:v2,runtime:y2},sky:t4}),...c,uniforms:{inverseProjectionMatrix:new K(new W),inverseViewMatrix:new K(new W),moonDirection:new K(r?.clone()??new G),moonAngularRadius:new K(i),lunarRadianceScale:new K(a),groundAlbedo:new K(s.clone()),shadowLengthBuffer:new K(null),...c.uniforms},defines:{PERSPECTIVE_CAMERA:`1`},depthWrite:!1,depthTest:!0}),this.shadowLength=null,this.sun=t,this.moon=n,this.ground=o}onBeforeRender(e,t,n,r,i,a){super.onBeforeRender(e,t,n,r,i,a);let{uniforms:o,defines:s}=this;o.inverseProjectionMatrix.value.copy(n.projectionMatrixInverse),o.inverseViewMatrix.value.copy(n.matrixWorld);let c=s.PERSPECTIVE_CAMERA!=null,l=n.isPerspectiveCamera===!0;l!==c&&(l?s.PERSPECTIVE_CAMERA=`1`:delete s.PERSPECTIVE_CAMERA,this.needsUpdate=!0);let u=this.groundAlbedo,d=s.GROUND_ALBEDO!=null,f=u.r!==0||u.g!==0||u.b!==0;f!==d&&(f?this.defines.GROUND_ALBEDO=`1`:delete this.defines.GROUND_ALBEDO,this.needsUpdate=!0);let p=this.shadowLength,m=s.HAS_SHADOW_LENGTH!=null,h=p!=null;h!==m&&(h?s.HAS_SHADOW_LENGTH=`1`:(delete s.HAS_SHADOW_LENGTH,o.shadowLengthBuffer.value=null),this.needsUpdate=!0),h&&(o.shadowLengthBuffer.value=p.map)}get moonDirection(){return this.uniforms.moonDirection.value}get moonAngularRadius(){return this.uniforms.moonAngularRadius.value}set moonAngularRadius(e){this.uniforms.moonAngularRadius.value=e}get lunarRadianceScale(){return this.uniforms.lunarRadianceScale.value}set lunarRadianceScale(e){this.uniforms.lunarRadianceScale.value=e}get groundAlbedo(){return this.uniforms.groundAlbedo.value}};y3([by(`SUN`)],x3.prototype,`sun`),y3([by(`MOON`)],x3.prototype,`moon`),y3([by(`GROUND`)],x3.prototype,`ground`);var S3=`precision highp float;
precision highp sampler3D;

#include "bruneton/definitions"

uniform AtmosphereParameters ATMOSPHERE;
uniform vec3 SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
uniform vec3 SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;

uniform sampler2D transmittance_texture;
uniform sampler3D scattering_texture;
uniform sampler2D irradiance_texture;
uniform sampler3D single_mie_scattering_texture;
uniform sampler3D higher_order_scattering_texture;

#include "bruneton/common"
#include "bruneton/runtime"

uniform vec3 sunDirection;

in vec3 vCameraPosition;
in vec3 vRayDirection;

layout(location = 0) out vec4 outputColor;

#include <mrt_layout>

in vec3 vColor;

void main() {
  #if !defined(PERSPECTIVE_CAMERA)
  outputColor = vec4(0.0);
  discard; // Rendering celestial objects without perspective doesn't make sense.
  #endif // !defined(PERSPECTIVE_CAMERA)

  #ifdef BACKGROUND
  vec3 rayDirection = normalize(vRayDirection);
  float r = length(vCameraPosition);
  float mu = dot(vCameraPosition, rayDirection) / r;

  if (RayIntersectsGround(ATMOSPHERE, r, mu)) {
    discard;
  }

  vec3 transmittance;
  vec3 radiance = GetSkyRadiance(
    vCameraPosition,
    normalize(vRayDirection),
    0.0, // Shadow length
    sunDirection,
    transmittance
  );
  radiance += transmittance * vColor;
  outputColor = vec4(radiance, 1.0);
  #else // BACKGROUND
  outputColor = vec4(vColor, 1.0);
  #endif // BACKGROUND

  #include <mrt_output>
}
`,C3=`precision highp float;
precision highp sampler3D;

#define saturate(x) clamp(x, 0.0, 1.0)

uniform mat4 projectionMatrix;
uniform mat4 modelViewMatrix;
uniform mat4 viewMatrix;
uniform mat4 matrixWorld;
uniform vec3 cameraPosition;
uniform float cameraFar;
uniform mat4 worldToECEFMatrix;
uniform vec3 altitudeCorrection;
uniform float pointSize;
uniform vec2 magnitudeRange;
uniform float intensity;

layout(location = 0) in vec3 position;
layout(location = 1) in float magnitude;
layout(location = 2) in vec3 color;

out vec3 vCameraPosition;
out vec3 vRayDirection;
out vec3 vEllipsoidCenter;
out vec3 vColor;

void main() {
  // Magnitude is stored between 0 to 1 within the given range.
  float m = mix(magnitudeRange.x, magnitudeRange.y, magnitude);
  vec3 v = pow(vec3(10.0), -vec3(magnitudeRange, m) / 2.5);
  vColor = vec3(intensity * color);
  vColor *= saturate((v.z - v.y) / (v.x - v.y));

  #ifdef BACKGROUND
  vec3 worldDirection = normalize(matrixWorld * vec4(position, 1.0)).xyz;
  vec3 cameraPositionECEF = (worldToECEFMatrix * vec4(cameraPosition, 1.0)).xyz;
  vCameraPosition = (cameraPositionECEF + altitudeCorrection) * METER_TO_LENGTH_UNIT;
  vRayDirection = (worldToECEFMatrix * vec4(worldDirection, 0.0)).xyz;
  gl_Position =
    projectionMatrix * viewMatrix * vec4(cameraPosition + worldDirection * cameraFar, 1.0);
  #else // BACKGROUND
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  #endif // BACKGROUND

  gl_PointSize = pointSize;
}
`,w3=Object.defineProperty,T3=(e,t,n,r)=>{for(var i=void 0,a=e.length-1,o;a>=0;a--)(o=e[a])&&(i=o(t,n,i)||i);return i&&w3(t,n,i),i},E3={...p4,pointSize:1,intensity:1,background:!0,ground:!0},e6=class extends m4{constructor(e){let{pointSize:t,intensity:n,background:r,ground:i,...a}={...E3,...e};super({name:`StarsMaterial`,glslVersion:gr,vertexShader:C3,fragmentShader:wy(S3,{bruneton:{common:_2,definitions:v2,runtime:y2}}),...a,uniforms:{projectionMatrix:new K(new W),modelViewMatrix:new K(new W),viewMatrix:new K(new W),matrixWorld:new K(new W),cameraFar:new K(0),pointSize:new K(0),magnitudeRange:new K(new wn(-2,8)),intensity:new K(n),...a.uniforms},defines:{PERSPECTIVE_CAMERA:`1`},depthWrite:!0,depthTest:!0}),this.pointSize=t,this.background=r,this.ground=i}onBeforeRender(e,t,n,r,i,a){super.onBeforeRender(e,t,n,r,i,a);let o=this.uniforms;o.projectionMatrix.value.copy(n.projectionMatrix),o.modelViewMatrix.value.copy(n.modelViewMatrix),o.viewMatrix.value.copy(n.matrixWorldInverse),o.matrixWorld.value.copy(i.matrixWorld),o.cameraFar.value=n.far,o.pointSize.value=this.pointSize*e.getPixelRatio();let s=n.isPerspectiveCamera===!0;this.defines.PERSPECTIVE_CAMERA!=null!==s&&(s?this.defines.PERSPECTIVE_CAMERA=`1`:delete this.defines.PERSPECTIVE_CAMERA,this.needsUpdate=!0)}get magnitudeRange(){return this.uniforms.magnitudeRange.value}get intensity(){return this.uniforms.intensity.value}set intensity(e){this.uniforms.intensity.value=e}};T3([by(`BACKGROUND`)],e6.prototype,`background`),T3([by(`GROUND`)],e6.prototype,`ground`),bh.WGS84;var t6=new la(`#fff2d8`),n6=1e-8,r6=3e4,i6=-1e3,a6=1e7,o6=5e6,s6=8e6,c6=new G,l6=.2126,u6=.7152,d6=.0722,f6=(e,t)=>{let n=Number.isFinite(t)?ya(t,0,1):1;if(n===1)return e;let{r,g:i,b:a}=e.radiance,o=l6*r+u6*i+d6*a,s=new la(o,o,o).lerp(e.radiance,n),c=Math.max(s.r,s.g,s.b),l=c>n6?s.clone().multiplyScalar(1/c):e.color.clone();return{...e,radiance:s,color:l}},p6=e=>Number.isFinite(e.x)&&Number.isFinite(e.y)&&Number.isFinite(e.z),m6=e=>!Number.isFinite(e.longitude)||Math.abs(e.longitude)>180?`longitude must be a finite value in degrees within [-180, 180]`:!Number.isFinite(e.latitude)||Math.abs(e.latitude)>90?`latitude must be a finite value in degrees within [-90, 90]`:!Number.isFinite(e.altitudeMeters)||e.altitudeMeters<i6||e.altitudeMeters>a6?`altitudeMeters must be within [${i6}, ${a6}]`:null,h6=(e,t,n)=>{if(!Number.isFinite(e.getTime()))return`instant must be a valid Date`;let r=m6(t);if(r)return`observer ${r}`;if(!n)return null;let i=m6(n.observer);return i?`sky reference observer ${i}`:p6(n.scenePosition)?null:`sky reference scenePosition must contain finite metre coordinates`},g6=e=>{if(!p6(e.directionToSunECEF))return`sun direction contains a non-finite component`;if(Math.abs(e.directionToSunECEF.length()-1)>1e-6)return`sun direction is not normalized`;if(!e.ecefToSceneMatrix.elements.every(Number.isFinite))return`ECEF-to-scene matrix contains a non-finite component`;let t=e.ecefToSceneMatrix.elements,n=[new G(t[0],t[4],t[8]),new G(t[1],t[5],t[9]),new G(t[2],t[6],t[10])];if(n.some(e=>Math.abs(e.length()-1)>1e-6)||Math.abs(n[0].dot(n[1]))>1e-6||Math.abs(n[0].dot(n[2]))>1e-6||Math.abs(n[1].dot(n[2]))>1e-6||Math.abs(t[3])>1e-12||Math.abs(t[7])>1e-12||Math.abs(t[11])>1e-12||Math.abs(t[12])>1e-12||Math.abs(t[13])>1e-12||Math.abs(t[14])>1e-12||Math.abs(t[15]-1)>1e-12)return`ECEF-to-scene matrix is not an affine orthonormal rotation`;let r=e.ecefToSceneMatrix.determinant();if(!Number.isFinite(r)||Math.abs(r-1)>1e-6)return`ECEF-to-scene matrix is not a proper orthonormal rotation`;if(!p6(e.ellipsoidCenterECEF))return`ellipsoid center contains a non-finite component`;let i=e.ellipsoidCenterECEF.length();return i<o6||i>s6?`ellipsoid center is outside the plausible WGS84 distance range`:null},_6=e=>g6(e.skyFrame)||(p6(e.directionToSun)?Math.abs(e.directionToSun.length()-1)>1e-6?`scene sun direction is not normalized`:![e.color.r,e.color.g,e.color.b].every(Number.isFinite)||![e.radiance.r,e.radiance.g,e.radiance.b].every(Number.isFinite)||!Number.isFinite(e.relativeIntensity)||e.relativeIntensity<0||e.relativeIntensity>1||!Number.isFinite(e.azimuthDegrees)||!Number.isFinite(e.elevationDegrees)?`sunlight color, intensity, or angles contain invalid values`:e.skyIrradianceCoefficients?.some(e=>!p6(e))?`sky irradiance contains a non-finite coefficient`:null:`scene sun direction contains a non-finite component`),v6={useTransmittanceLut:!0,useIrradianceLut:!0},y6=({east:e,north:t,up:n})=>new W().set(e.x,e.y,e.z,0,n.x,n.y,n.z,0,-t.x,-t.y,-t.z,0,0,0,0,1);function b6({longitude:e,latitude:t,altitudeMeters:n}){let r=new wh(_y(e),_y(t),n).toECEF(),i=new G,a=new G,o=new G;return bh.WGS84.getEastNorthUpVectors(r,i,a,o),{observerECEF:r,east:i,north:a,up:o}}var x6=(e,{east:t,north:n,up:r},i)=>i.set(e.dot(t),e.dot(r),-e.dot(n)).normalize(),S6=(e,t,n)=>{let r=n?b6(n.observer):t,i=y6(r);n?.sceneFromLocal&&i.premultiply(n.sceneFromLocal);let a=i.clone().invert(),o=(n?.scenePosition??new G).clone().applyMatrix4(a).sub(r.observerECEF);return{directionToSunECEF:e.clone(),ecefToSceneMatrix:i,ellipsoidCenterECEF:o}},C6=(e,t,{observerECEF:n,east:r,north:i,up:a})=>e?.irradianceTexture?(e.worldToECEFMatrix.makeBasis(r,a,c6.copy(i).negate()).setPosition(n),e.sunDirection.copy(t),e.position.set(0,0,0),e.updateMatrixWorld(!0),e.update(),e.sh.coefficients.map(e=>e.clone())):null,w6=e=>{let t=N(Math.asin(ya(e.y,-1,1)));return{azimuthDegrees:(N(Math.atan2(e.x,-e.z))+360)%360,elevationDegrees:t}},T6=(e,t)=>{let n=b6(t.observer),r=x6(e.skyFrame.directionToSunECEF,n,new G);return t.sceneFromLocal&&r.transformDirection(t.sceneFromLocal),{...e,directionToSun:r,...w6(r),skyFrame:S6(e.skyFrame.directionToSunECEF,n,t)}},E6=(e,t,n,r=null,i)=>{let a=b6(t),{observerECEF:o,up:s}=a,c=new G(...O(e)),l=x6(c,a,new G);i?.sceneFromLocal&&l.transformDirection(i.sceneFromLocal);let u=S6(c,a,i),d=C6(r,c,a),{azimuthDegrees:f,elevationDegrees:p}=w6(l);if(!n){let e=Math.sqrt(ya(l.y,0,1));return{directionToSun:l,color:t6.clone(),relativeIntensity:e,radiance:t6.clone().multiplyScalar(e),atmosphericTransmittanceReady:!1,atmosphericIrradianceReady:d!==null,skyIrradianceCoefficients:d,azimuthDegrees:f,elevationDegrees:p,skyFrame:u}}let m=o3(n,o,c,new la,{ellipsoid:bh.WGS84,correctAltitude:!0}),h=o3(n,o,s,new la,{ellipsoid:bh.WGS84,correctAltitude:!0}),g=Math.max(m.r,m.g,m.b,0),_=Math.max(h.r,h.g,h.b,n6);return{directionToSun:l,color:g>n6?m.clone().multiplyScalar(1/g):new la(0,0,0),relativeIntensity:ya(g/_,0,1),radiance:m,atmosphericTransmittanceReady:!0,atmosphericIrradianceReady:d!==null,skyIrradianceCoefficients:d,azimuthDegrees:f,elevationDegrees:p,skyFrame:u}},eb=class{transmittanceTexture=null;irradianceTexture=null;scatteringTexture=null;skyLightProbe=new h3({ellipsoid:bh.WGS84,correctAltitude:!0});transmittanceLoading=!1;irradianceLoading=!1;scatteringLoading=!1;transmittanceRetryAt=0;irradianceRetryAt=0;scatteringRetryAt=0;disposed=!1;get ready(){return this.transmittanceTexture!==null&&this.irradianceTexture!==null}get skyReady(){return this.skyTextures!==null}get skyTextures(){return!this.transmittanceTexture||!this.irradianceTexture||!this.scatteringTexture?null:{transmittanceTexture:this.transmittanceTexture,irradianceTexture:this.irradianceTexture,scatteringTexture:this.scatteringTexture}}get isSkyLoading(){return this.transmittanceLoading||this.irradianceLoading||this.scatteringLoading}isLoadingFor(e=v6){return e.useTransmittanceLut&&this.transmittanceLoading||e.useIrradianceLut&&this.irradianceLoading}ensure(e,t=v6){if(this.disposed)return;let n=()=>{this.isLoadingFor(t)||e()};t.useTransmittanceLut&&this.ensureTransmittance(n),t.useIrradianceLut&&this.ensureIrradiance(n)}ensureSky(e){if(this.disposed||this.skyReady)return;let t=!1,n=()=>{!t&&!this.isSkyLoading&&(t=!0,e())};this.ensureTransmittance(n),this.ensureIrradiance(n),this.ensureScattering(n)}ensureTransmittance(e){this.transmittanceTexture||this.transmittanceLoading||Date.now()<this.transmittanceRetryAt||(this.transmittanceLoading=!0,new hy(va,t2,{width:256,height:64}).load(`${p2}/transmittance.bin`,t=>{this.transmittanceLoading=!1,this.disposed?t.dispose():(this.transmittanceRetryAt=0,this.transmittanceTexture=t,e())},void 0,t=>{this.transmittanceLoading=!1,this.disposed||(this.transmittanceRetryAt=Date.now()+r6,console.error(`[SHADOW] Takram transmittance LUT failed`,t),e())}))}ensureIrradiance(e){this.irradianceTexture||this.irradianceLoading||Date.now()<this.irradianceRetryAt||(this.irradianceLoading=!0,new hy(va,t2,{width:64,height:16}).load(`${p2}/irradiance.bin`,t=>{this.irradianceLoading=!1,this.disposed?t.dispose():(this.irradianceRetryAt=0,this.irradianceTexture=t,this.skyLightProbe.irradianceTexture=t,e())},void 0,t=>{this.irradianceLoading=!1,this.disposed||(this.irradianceRetryAt=Date.now()+r6,console.error(`[SHADOW] Takram irradiance LUT failed`,t),e())}))}ensureScattering(e){this.scatteringTexture||this.scatteringLoading||Date.now()<this.scatteringRetryAt||(this.scatteringLoading=!0,new hy(rn,t2,{width:256,height:128,depth:32}).load(`${p2}/scattering.bin`,t=>{this.scatteringLoading=!1,this.disposed?t.dispose():(this.scatteringRetryAt=0,this.scatteringTexture=t,e())},void 0,t=>{this.scatteringLoading=!1,this.disposed||(this.scatteringRetryAt=Date.now()+r6,console.error(`[SHADOW] Takram scattering LUT failed`,t),e())}))}evaluate(e,t,n=v6,r){return f6(E6(e,t,n.useTransmittanceLut?this.transmittanceTexture:null,n.useIrradianceLut?this.skyLightProbe:null,r),n.sunlightTint??1)}dispose(){this.disposed||(this.disposed=!0,this.transmittanceLoading=!1,this.irradianceLoading=!1,this.scatteringLoading=!1,this.transmittanceRetryAt=0,this.irradianceRetryAt=0,this.scatteringRetryAt=0,this.transmittanceTexture?.dispose(),this.irradianceTexture?.dispose(),this.scatteringTexture?.dispose(),this.transmittanceTexture=null,this.irradianceTexture=null,this.scatteringTexture=null,this.skyLightProbe.irradianceTexture=null,this.skyLightProbe.sh.zero())}},tb=`shadow-simulation-atmospheric-sky`,nb=-100,rb=`carmaOutputToSrgb`,ib=`carmaDisplayExposure`,ab=new G,ob=new G,sb=class extends x3{observerScenePosition=new G;hasObserverScenePosition=!1;viewCamera=null;copyCameraSettings(e){if(super.copyCameraSettings(e),!this.hasObserverScenePosition)return;let t=this.uniforms;t.cameraPosition.value.copy(this.observerScenePosition),this.correctAltitude&&g2(ab.copy(this.observerScenePosition).applyMatrix4(t.worldToECEFMatrix.value),this.atmosphere.bottomRadius,this.ellipsoid,t.altitudeCorrection.value)}onBeforeRender(e,t,n,r,i,a){super.onBeforeRender(e,t,this.viewCamera??n,r,i,a)}},cb=e=>{e.uniforms.toneMappingExposure=new K(1),e.uniforms[rb]=new K(!1),e.uniforms[ib]=new K(2),e.fragmentShader=e.fragmentShader.replace(`precision highp sampler3D;`,`precision highp sampler3D;

uniform bool ${rb};
uniform float ${ib};
#include <tonemapping_pars_fragment>

vec4 carmaLinearToSrgb(vec4 value) {
  return vec4(
    mix(
      pow(value.rgb, vec3(0.41666)) * 1.055 - vec3(0.055),
      value.rgb * 12.92,
      vec3(lessThanEqual(value.rgb, vec3(0.0031308)))
    ),
    value.a
  );
}`).replace(`vec3 rayDirection = normalize(vRayDirection);`,`vec3 rayDirection = normalize(vRayDirection);

  // The actual ground is rendered by streamed Three geometry. Do not let the
  // atmosphere shader add a second ellipsoid/zero-ground backdrop below it.
  // Rays that would hit that synthetic ground sample the tangent atmosphere
  // instead, so missing terrain reveals sky rather than a dark plane.
  if (RayIntersectsGround(
    ATMOSPHERE,
    length(cameraPosition),
    dot(cameraPosition, rayDirection) / length(cameraPosition)
  )) {
    vec3 localUp = normalize(cameraPosition);
    float radius = max(length(cameraPosition), ATMOSPHERE.bottom_radius);
    float tangentMu = -sqrt(max(
      0.0,
      1.0 - ATMOSPHERE.bottom_radius * ATMOSPHERE.bottom_radius / (radius * radius)
    )) + 1e-5;
    vec3 tangent = rayDirection - localUp * dot(rayDirection, localUp);
    if (dot(tangent, tangent) < 1e-8) {
      tangent = normalize(cross(localUp, vec3(1.0, 0.0, 0.0)));
      if (dot(tangent, tangent) < 1e-8) {
        tangent = normalize(cross(localUp, vec3(0.0, 0.0, 1.0)));
      }
    } else {
      tangent = normalize(tangent);
    }
    rayDirection = normalize(
      tangent * sqrt(max(0.0, 1.0 - tangentMu * tangentMu)) +
      localUp * tangentMu
    );
  }`).replace(`outputColor.a = 1.0;`,`outputColor.rgb *= ${ib};
  outputColor.a = 1.0;
  if (${rb}) {
    // SkyMaterial is raw GLSL: match terrain's AgX on the display target.
    // Offscreen samples stay linear HDR until the shared final composite.
    outputColor.rgb = AgXToneMapping(outputColor.rgb);
    outputColor = carmaLinearToSrgb(outputColor);
  }`)},lb=e=>{let t=new sb({groundAlbedo:e,moon:!1,side:2,sun:!0});cb(t),t.depthTest=!1,t.depthWrite=!1;let n=new Tr;n.setAttribute(`position`,new C([-1,-1,0,3,-1,0,-1,3,0],3));let r=new dt(n,t);r.name=tb,r.visible=!1,r.frustumCulled=!1,r.renderOrder=nb,r.castShadow=!1,r.receiveShadow=!1,r.onBeforeRender=e=>{t.uniforms.toneMappingExposure.value=e.toneMappingExposure,t.uniforms[rb].value=e.getRenderTarget()===null};let i=!1,a=!1,o=e=>{a=e,r.visible=e&&!i};return{mesh:r,update(e,n){return n?!g6(e)&&(o(!0),t.irradianceTexture=n.irradianceTexture,t.scatteringTexture=n.scatteringTexture,t.transmittanceTexture=n.transmittanceTexture,t.sunDirection.copy(e.directionToSunECEF),t.worldToECEFMatrix.copy(e.ecefToSceneMatrix).invert().setPosition(ob.copy(e.ellipsoidCenterECEF).negate()),!0):(o(!1),!1)},updateViewCamera(e){t.viewCamera=e},updateObserverScenePosition(e){t.observerScenePosition.copy(e),t.hasObserverScenePosition=!0},updateGroundAlbedo(e){t.groundAlbedo.copy(e)},setHeld(e){i=e,o(a)},dispose(){n.dispose(),t.dispose()}}},ub=(e,t,n,r)=>{if(!e)return t;let i=r+e.guardMetersX,a=r+e.guardMetersY,o=e=>n.left-i>=e.left&&n.right+i<=e.right&&n.bottom-a>=e.bottom&&n.top+a<=e.top;if(o(e))return e;let s=e.right-e.left,c=e.top-e.bottom,l=Math.round((n.left+n.right)/2/e.metersPerTexelX)*e.metersPerTexelX,u=Math.round((n.bottom+n.top)/2/e.metersPerTexelY)*e.metersPerTexelY,d={...e,left:l-s/2,right:l+s/2,bottom:u-c/2,top:u+c/2};return o(d)?d:t},db=e=>{let t=e.receiverTexelMeters!==void 0&&Number.isFinite(e.receiverTexelMeters)&&e.receiverTexelMeters>0?e.receiverTexelMeters:e.metersPerTexel,n=ya(t*1.2/Math.max(.2,e.elevationSine),.05,8),r=Math.max(e.depthRangeMeters,1),i=-ya(t*4/r,2**-52,.01),a=e.maxReceiverBiasMeters!==void 0&&Number.isFinite(e.maxReceiverBiasMeters)?Math.max(0,e.maxReceiverBiasMeters):1/0,o=e.receiverBiasMeters!==void 0&&Number.isFinite(e.receiverBiasMeters)?Math.max(0,e.receiverBiasMeters):void 0;return{bias:Math.max(o===void 0?i:-o/r,-a/r),normalBias:Math.min(o??n,a)}},fb=(e,t)=>{let n=e.shadow,r=n.camera,i=n.updateMatrices,a=r.matrixAutoUpdate,o=r.matrixWorldAutoUpdate,s=new W,c=new W,l=new W,u=new W,d=new G,f=new G(0,1,0);return n.updateMatrices=function(p){r.matrixAutoUpdate=a,r.matrixWorldAutoUpdate=o,i.call(this,p);let m=e.parent;p===e&&m&&t()&&(m.updateWorldMatrix(!0,!1),u.copy(m.matrixWorld).invert(),e.target.getWorldPosition(d).applyMatrix4(u),c.lookAt(e.position,d,f).setPosition(e.position),s.copy(r.matrixWorld),r.matrixWorld.multiplyMatrices(m.matrixWorld,c),r.matrix.copy(r.matrixWorld),r.matrixWorldInverse.copy(r.matrixWorld).invert(),r.position.setFromMatrixPosition(r.matrixWorld),r.matrixAutoUpdate=!1,r.matrixWorldAutoUpdate=!1,n.matrix.multiply(s).multiply(r.matrixWorldInverse),l.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n.getFrustum().setFromProjectionMatrix(l,r.coordinateSystem,r.reversedDepth))},()=>{n.updateMatrices=i,r.matrixAutoUpdate=a,r.matrixWorldAutoUpdate=o}},pb=2048,mb=8192,hb=2,gb=50,_b=1e4,vb=.04,yb=25,bb=.05,xb=new G(0,1,0),Sb=(e,t,n=new W)=>n.lookAt(e,t,xb).setPosition(e).invert(),Cb=(e,t)=>{if(e.length===0)return null;let n=e.map(e=>e.clone().applyMatrix4(t)),r=Math.min(...n.map(({x:e})=>e)),i=Math.max(...n.map(({x:e})=>e)),a=Math.min(...n.map(({y:e})=>e)),o=Math.max(...n.map(({y:e})=>e)),s=n.map(({z:e})=>-e),c=Math.max(0,Math.min(...s)),l=Math.max(c+.01,Math.max(...s)),u=(r+i)/2,d=(a+o)/2,f=Math.max((i-r)/2,hb/2),p=Math.max((o-a)/2,hb/2);return{left:u-f,right:u+f,bottom:d-p,top:d+p,near:c,far:l}},wb=(e,t=mb)=>e>=16?t:Math.min(t,pb*Math.sqrt(e)),Tb=class{host;lights;softSun=!1;lastSoftFit=null;maxShadowMapSize=mb;mapAllocation=null;disposed=!1;mountedShadowCamera=!1;restoreShadowCameras=[];retainedRaster=null;constructor(e){this.host=e,this.lights=Array.from({length:1},()=>{let t=new m(0xffffff,0);return t.name=`shadow-simulation-sun`,t.visible=!1,t.castShadow=!1,t.shadow.camera.name=`shadow-simulation-shadow-camera`,t.shadow.autoUpdate=!1,t.shadow.radius=0,t.shadow.bias=0,t.shadow.normalBias=bb,e.add(t,t.target),this.restoreShadowCameras.push(fb(t,()=>this.mountedShadowCamera)),t})}setMaxShadowMapSize(e){if(!Number.isFinite(e)||e<=0)return;let t=Math.max(256,Math.floor(e));this.disposed||this.maxShadowMapSize===t||(this.maxShadowMapSize=t)}setSoftSun(e){this.disposed||this.softSun===e||(e||this.restoreSunDiscCenter(),this.softSun=e,e||(this.lastSoftFit=null))}applySunDiscSample(e,t,n=!0){if(this.disposed)return;let r=this.lastSoftFit;if(!r)return;let i=Math.max(1,Math.floor(t)),a=(Math.floor(e)%i+i)%i,{angularRadius:o,tangentA:s,tangentB:c}=b(a,i),l=r.tangentA.clone().multiplyScalar(s).addScaledVector(r.tangentB,c).normalize(),u=r.directionToSun.clone().multiplyScalar(Math.cos(o)).addScaledVector(l,Math.sin(o)).normalize(),d=this.lights[0],[f,p]=n&&i>1?xf(a):[0,0],m=d.shadow.camera,h=r.rasterBounds,g=f*(h.right-h.left)/d.shadow.mapSize.x,_=p*(h.top-h.bottom)/d.shadow.mapSize.y;m.left=h.left+g,m.right=h.right+g,m.bottom=h.bottom+_,m.top=h.top+_,m.updateProjectionMatrix(),d.position.copy(u).multiplyScalar(r.lightDistance).add(r.anchorPosition),d.updateMatrixWorld(!0),d.target.updateMatrixWorld(!0),d.shadow.updateMatrices(d),d.shadow.needsUpdate=!0}restoreSunDiscCenter(){if(this.disposed||!this.lastSoftFit)return;let e=this.lastSoftFit,t=this.lights[0],n=t.shadow.camera;n.left=e.rasterBounds.left,n.right=e.rasterBounds.right,n.bottom=e.rasterBounds.bottom,n.top=e.rasterBounds.top,n.updateProjectionMatrix(),t.position.copy(e.directionToSun).multiplyScalar(e.lightDistance).add(e.anchorPosition),t.updateMatrixWorld(!0),t.target.updateMatrixWorld(!0),t.shadow.updateMatrices(t),t.shadow.needsUpdate=!0}invalidate(){this.lights[0].shadow.needsUpdate=!0}update({receiverWorldPoints:e,receiverAnchorWorldPosition:t,minimumElevationMeters:n,maximumElevationMeters:r,directionToSun:i,color:a,intensity:o,shadowIntensity:s,quality:c,groundTexelFit:l=!0,stabilizeMapSize:u=!1,mapTexelBudget:d,casterMapTexelBudget:f,groundTexelTargetMeters:p,maxReceiverBiasMeters:m,receiverBiasMeters:h,receiverTexelMeters:g,rasterKey:_,mountedShadowCamera:v=!1}){if(this.disposed)return null;if(this.mountedShadowCamera=v,e.length===0){for(let e of this.lights)e.visible=!1,e.castShadow=!1,e.intensity=0,e.shadow.needsUpdate=!1;return null}let y=i.clone().normalize(),b=Math.max(0,r-n),x=Math.max(vb,y.y),S=ya((b+300)/x+gb,gb,_b),C=S+b+yb,w=wb(c,this.maxShadowMapSize),T=vf(d,Math.floor(w)**2,this.maxShadowMapSize),E=Math.floor(Math.sqrt(T)),D=new la(a),O=t.clone(),k=e.reduce((e,n)=>Math.max(e,n.distanceTo(t)),0),A=k+C,j=this.lights[0];j.position.copy(y).multiplyScalar(A).add(O),j.target.position.copy(O),j.updateMatrixWorld(!0),j.target.updateMatrixWorld(!0),j.shadow.updateMatrices(j);let M=Cb(e,Sb(j.position,j.target.position));if(!M)return null;let N=bf(k,y.y,this.softSun?Te:0),P=this.softSun?Math.max(Math.tan(Te)*A,N.planarMeters):0,F={maxMapSize:this.maxShadowMapSize,elevationSine:y.y,sunDiscGuardMeters:P,groundTexelFit:l,groundTexelTargetMeters:p},I=yf(M,{...F,mapSize:E,mapTexelBudget:T,mapDimensions:u&&this.mapAllocation?.texelBudget===T&&this.mapAllocation.maxMapSize===this.maxShadowMapSize&&this.mapAllocation.groundTexelFit===l?this.mapAllocation:void 0}),L=JSON.stringify([_,T,this.maxShadowMapSize,l,p,this.softSun]),ee=this.retainedRaster,R=ub(_!==void 0&&ee?.key===L&&ee.anchor.distanceToSquared(O)<1e-18&&ee.direction.distanceToSquared(y)<1e-18?ee.fit:void 0,I,M,P);this.retainedRaster=_===void 0?null:{key:L,anchor:O.clone(),direction:y.clone(),fit:R};let te=vf(f,T,this.maxShadowMapSize),ne=f===void 0?R:yf(M,{...F,mapSize:Math.floor(Math.sqrt(te)),mapTexelBudget:te});this.mapAllocation={width:R.mapWidth,height:R.mapHeight,texelBudget:T,maxMapSize:this.maxShadowMapSize,groundTexelFit:l};let re=Math.max(R.metersPerTexelX,R.metersPerTexelY),ie=Math.max(R.guardMetersX,R.guardMetersY),ae={left:R.left,right:R.right,bottom:R.bottom,top:R.top,near:Math.max(.01,M.near-N.depthMeters-S-b-yb),far:Math.max(1,M.far+N.depthMeters+b+yb)};ae.far=Math.max(ae.near+1,ae.far);let oe=new G;Math.abs(y.y)>.99?oe.set(1,0,0):oe.crossVectors(new G(0,1,0),y).normalize();let se=new G().crossVectors(y,oe),z=this.lights[0];z.visible=!0,z.castShadow=!0,z.intensity=o,z.color.copy(D),z.shadow.intensity=ya(s,0,1),z.shadow.needsUpdate=!0,(z.shadow.mapSize.x!==R.mapWidth||z.shadow.mapSize.y!==R.mapHeight)&&(z.shadow.map?.dispose(),z.shadow.map=null,z.shadow.mapSize.set(R.mapWidth,R.mapHeight)),z.position.copy(y).multiplyScalar(A).add(O),z.target.position.copy(O);let ce=db({metersPerTexel:re,receiverTexelMeters:g,elevationSine:y.y,depthRangeMeters:ae.far-ae.near,maxReceiverBiasMeters:m,receiverBiasMeters:h});z.shadow.bias=ce.bias,z.shadow.normalBias=ce.normalBias;let B=z.shadow.camera;B.left=ae.left,B.right=ae.right,B.bottom=ae.bottom,B.top=ae.top,B.near=ae.near,B.far=ae.far,B.updateProjectionMatrix(),z.updateMatrixWorld(!0),z.target.updateMatrixWorld(!0),z.shadow.updateMatrices(z),this.lastSoftFit=this.softSun?{directionToSun:y.clone(),tangentA:oe,tangentB:se,anchorPosition:O.clone(),lightDistance:A,rasterBounds:ae}:null;let V=j.shadow.camera;return{sampleCount:1,totalShadowTexels:R.mapWidth*R.mapHeight,mapTexelBudget:p===void 0?T:void 0,casterReachMeters:S,casterMetersPerTexel:[ne.metersPerTexelX,ne.metersPerTexelY],camera:{receiverPointCount:e.length,receiverLeftMeters:M.left,receiverRightMeters:M.right,receiverBottomMeters:M.bottom,receiverTopMeters:M.top,leftMeters:V.left,rightMeters:V.right,bottomMeters:V.bottom,topMeters:V.top,nearMeters:V.near,farMeters:V.far,shadowMapWidth:R.mapWidth,shadowMapHeight:R.mapHeight,viewMatrixElements:[...Sb(j.position,j.target.position).elements],projectionMatrixElements:[...V.projectionMatrix.elements],guardMeters:ie,metersPerTexel:re,metersPerTexelX:R.metersPerTexelX,metersPerTexelY:R.metersPerTexelY,groundTexelWidthMeters:R.groundTexelWidthMeters,groundTexelHeightMeters:R.groundTexelHeightMeters,groundTexelFitLimited:R.groundTexelFitLimited,groundTexelFit:l,groundTexelTargetMeters:p}}}dispose(){if(!this.disposed){this.disposed=!0;for(let e of this.restoreShadowCameras)e();for(let e of this.lights)e.shadow.map?.dispose(),this.host.remove(e.target,e)}}},Eb=e=>{e.depthTexture?.dispose(),e.dispose()},e8=(e,t)=>e*t*8,t8=class{entries=new Map;retainedBytes=0;capacityBytes=0;activeVariantIds=null;hits=0;misses=0;get bytes(){return this.retainedBytes}get count(){return this.entries.size}get availableBytes(){return Math.max(0,this.capacityBytes-this.retainedBytes)}has(e){return this.entries.has(e)}setActiveVariants(e){this.activeVariantIds=e}setBudget(e,t){this.capacityBytes=Math.max(0,e-t),this.evictInactive(0);for(let e of this.entries.keys()){if(this.retainedBytes<=this.capacityBytes)break;this.remove(e)}}get(e){let t=this.entries.get(e);return t?this.hits+=1:this.misses+=1,t?.target}admit(e,t,n,r=t,i={}){if(this.entries.has(e))return!1;let a=e8(n.width,n.height);return a>this.capacityBytes||(i.evictInactive!==!1&&this.activeVariantIds?.has(r)&&this.evictInactive(a),this.retainedBytes+a>this.capacityBytes)?!1:(this.entries.set(e,{pageId:t,variantId:r,target:n,bytes:a}),this.retainedBytes+=a,!0)}invalidate(e){for(let[t,n]of this.entries)n.pageId===e&&this.remove(t)}clear(){for(let e of this.entries.keys())this.remove(e)}evictInactive(e){if(this.activeVariantIds)for(let[t,n]of this.entries){if(this.retainedBytes+e<=this.capacityBytes)break;this.activeVariantIds.has(n.variantId)||this.remove(t)}}remove(e){let t=this.entries.get(e);t&&(this.entries.delete(e),this.retainedBytes-=t.bytes,Eb(t.target))}},n8=16,r8=4,i8=class{scene;renderer;memoryBudgetBytes;host;pages=new Map;activePageIds=new Set;activeSamples=1;prewarmPageIds=new Set;prewarmSamples=1;prewarmRevision=0;prewarmSink=null;prewarmCamera=new on([]);cache=new t8;scratchBytes=0;depthRenders=0;colorPasses=0;disposed=!1;streamedTarget=null;maxMapSize;constructor(e,t,n,r=4096,i=e){if(this.scene=e,this.renderer=t,this.memoryBudgetBytes=n,this.host=i,!Number.isFinite(n)||!(n>=e8(64,64)))throw RangeError(`Shadow page budget must fit at least one 64-square page`);if(!Number.isFinite(r)||r<64)throw RangeError(`Maximum shadow page size must be finite and at least 64`);if(t.shadowMap.type!==1)throw Error(`Tiled shadow reference requires the shared PCF shadow path`);this.maxMapSize=Math.max(64,2**Math.floor(Math.log2(Math.min(r,t.capabilities.maxTextureSize,Math.sqrt(n/8)))))}setView(e,t,n,r,i,a){if(this.disposed)return;if(this.clearPrewarmView(),![i.directionToSun.x,i.directionToSun.y,i.directionToSun.z].every(Number.isFinite)||i.directionToSun.lengthSq()===0||i.directionToSun.y<=0)throw RangeError(`Tiled shadow reference requires a finite sun direction above the horizon`);let o=gm(e,t,n,r);this.activePageIds=new Set(o.map(({id:e})=>e));for(let e of o)this.configurePage(e,i,a);let s=Math.max(32,this.activePageIds.size*2);for(let[e,t]of this.pages){if(this.pages.size<=s)break;this.activePageIds.has(e)||(this.cache.invalidate(e),t.controller.dispose(),this.pages.delete(e))}this.updateActiveVariants(),this.scratchBytes=Math.max(0,...Array.from(this.activePageIds,e=>{let t=this.pages.get(e);return e8(t.width,t.height)})),this.streamedTarget&&e8(this.streamedTarget.width,this.streamedTarget.height)>this.scratchBytes&&(Eb(this.streamedTarget),this.streamedTarget=null),this.cache.setBudget(this.memoryBudgetBytes,this.reservedBytes)}updatePresentation(e){if(this.disposed)return;e.updateMatrixWorld(!0);let t=new W().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n=new ue().setFromProjectionMatrix(t),r=new Set;for(let[e,i]of this.pages)n.intersectsBox(i.receiverBounds)&&(i.screenBounds.copy(pm(i.receiverBounds,t)),r.add(e));this.activePageIds=r,this.updateActiveVariants()}get reservedBytes(){return this.scratchBytes+(this.prewarmSink?r8:0)}setPrewarmView(e,t,n,r,i,a){if(this.clearPrewarmView(),this.disposed)return;if(!Number.isSafeInteger(a)||a<1||a>4096||!(r>0&&Number.isFinite(r))||![n.x,n.y].every(e=>e>0&&Number.isFinite(e))||!i.directionToSun.toArray().every(Number.isFinite)||i.directionToSun.y<=0)throw RangeError(`Invalid shadow prewarm view`);let o=new W().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s=new Set;for(let{id:t,bounds:n}of e){if(s.has(t)||n.isEmpty()||![...n.min.toArray(),...n.max.toArray()].every(Number.isFinite))throw RangeError(`Prewarm cells require unique IDs and finite bounds`);s.add(t)}this.prewarmSamples=a;for(let t of e){if(this.prewarmPageIds.size>=n8)break;this.activePageIds.has(t.id)||!this.pages.has(t.id)&&this.pages.size>=Math.max(32,this.activePageIds.size*2)||(this.configurePage({...t,screenBounds:new ua,groundTexelTargetMeters:Math.max(1e-9,2*r/hm(t.bounds,o,n))},i),this.prewarmPageIds.add(t.id))}}clearPrewarmView(){this.prewarmPageIds.clear(),this.prewarmRevision+=1}get prewarmPages(){let e=[...this.prewarmPageIds].map(e=>{let t=this.pages.get(e),n=this.countPrewarmSamples(e,t);return{id:e,receiverBounds:t.receiverBounds.clone(),casterBounds:t.casterBounds.clone(),width:t.width,height:t.height,samples:this.prewarmSamples,cachedSamples:n,sampleBudget:n,limited:t.limited,canPrewarm:!1}}),t=this.cache.availableBytes-(this.prewarmSink?0:r8);for(;t>0;){let n=e.filter(e=>e.sampleBudget<e.samples&&e8(e.width,e.height)<=t).sort((e,t)=>e.sampleBudget-t.sampleBudget);if(n.length===0)break;for(let e of n){let n=e8(e.width,e.height);n>t||(e.sampleBudget+=1,t-=n)}}return e.map(e=>({...e,canPrewarm:e.sampleBudget>e.cachedSamples}))}canPrewarm(e){return!this.disposed&&this.prewarmPages.some(t=>t.id===e&&t.canPrewarm)}countPrewarmSamples(e,t){let n=JSON.stringify([e,t.projectionKey,this.prewarmSamples]),r=0;for(let e=0;e<this.prewarmSamples;e+=1)this.cache.has(JSON.stringify([n,e]))&&(r+=1);return r}prewarmNext(e,t,n={}){let r=this.pages.get(t),i=!this.disposed&&this.prewarmPageIds.has(t)&&!!r,a=(e,a=!1)=>{let o=i?this.countPrewarmSamples(t,r):0;return{pageId:t,rendered:e,cachedSamples:o,totalSamples:i?this.prewarmSamples:0,complete:i&&o===this.prewarmSamples,budgetLimited:a,aborted:n.signal?.aborted===!0}};if(!i||n.signal?.aborted)return a(0);let o=this.prewarmRevision,s=r.contentRevision;if(this.renderer.shadowMap.type!==1)throw Error(`Shadow prewarm requires the shared PCF shadow path`);let c=JSON.stringify([t,r.projectionKey,this.prewarmSamples]),l=0;for(;l<this.prewarmSamples&&this.cache.has(JSON.stringify([c,l]));)l+=1;if(l===this.prewarmSamples)return a(0);if(!this.canPrewarm(t)||e8(r.width,r.height)+(this.prewarmSink?0:r8)>this.cache.availableBytes)return a(0,!0);this.prewarmSink||(this.prewarmSink=new xa(1,1,{depthBuffer:!1}),this.cache.setBudget(this.memoryBudgetBytes,this.reservedBytes));let u=r.controller.lights[0];this.prewarmSamples===1?r.controller.restoreSunDiscCenter():r.controller.applySunDiscSample(l,this.prewarmSamples),u.shadow.map=null,u.shadow.needsUpdate=!0;let d=u.visible;u.visible=!0,this.prewarmCamera.layers.mask=e.layers.mask,this.prewarmCamera.matrixAutoUpdate=!1,this.prewarmCamera.matrixWorldAutoUpdate=!1,this.prewarmCamera.matrixWorld.copy(e.matrixWorld),this.prewarmCamera.matrixWorldInverse.copy(e.matrixWorldInverse),this.prewarmCamera.projectionMatrix.copy(e.projectionMatrix);let f=0;try{this.renderPrewarmDepth(u);let e=u.shadow.map;e&&(f=1,this.depthRenders+=1,!n.signal?.aborted&&o===this.prewarmRevision&&s===r.contentRevision&&this.prewarmPageIds.has(t)&&this.cache.admit(JSON.stringify([c,l]),t,e,c,{evictInactive:!1})||Eb(e))}catch(e){throw u.shadow.map&&Eb(u.shadow.map),e}finally{u.visible=d,u.shadow.map=null}return a(f)}renderPrewarmDepth(e){let{renderer:t,scene:n}=this,r=t.getContext(),i=t.getRenderTarget(),a=t.getActiveCubeFace(),o=t.getActiveMipmapLevel(),s=t.getViewport(new ua),c=t.getScissor(new ua),l=t.getScissorTest(),u=r.getParameter(r.DRAW_FRAMEBUFFER_BINDING),d=r.getParameter(r.READ_FRAMEBUFFER_BINDING),f=new ua().fromArray(r.getParameter(r.VIEWPORT)),p=new ua().fromArray(r.getParameter(r.SCISSOR_BOX)),m=r.isEnabled(r.SCISSOR_TEST),h=r.isEnabled(r.DEPTH_TEST),g=r.getParameter(r.DEPTH_RANGE),_=r.getParameter(r.DEPTH_WRITEMASK),v=r.getParameter(r.DEPTH_FUNC),y=r.getParameter(r.DEPTH_CLEAR_VALUE),b=r.getParameter(r.COLOR_CLEAR_VALUE),x=r.getParameter(r.COLOR_WRITEMASK),S=t.clippingPlanes,C=t.autoClear,w=n.background,T=t.xr.enabled,E=t.shadowMap.enabled,D=t.shadowMap.autoUpdate,O=t.shadowMap.needsUpdate,k=[];n.traverse(t=>{let n=t;n.isLight&&n.castShadow&&n!==e&&k.push(n)});try{t.resetState(),t.autoClear=!1,t.xr.enabled=!1,t.shadowMap.enabled=!0,t.shadowMap.autoUpdate=!0;for(let e of k)e.castShadow=!1;n.background=null,t.clippingPlanes=S,t.setRenderTarget(this.prewarmSink),r.depthRange(0,1),t.render(n,this.prewarmCamera)}finally{t.clippingPlanes=S,t.autoClear=C,t.xr.enabled=T,t.shadowMap.enabled=E,t.shadowMap.autoUpdate=D,t.shadowMap.needsUpdate=O;for(let e of k)e.castShadow=!0;n.background=w,t.resetState(),t.setRenderTarget(i,a,o),t.setViewport(s),t.setScissor(c),t.setScissorTest(l),t.state.bindFramebuffer(r.DRAW_FRAMEBUFFER,u),t.state.bindFramebuffer(r.READ_FRAMEBUFFER,d),t.state.viewport(f),t.state.scissor(p),t.state.setScissorTest(m),h?t.state.enable(r.DEPTH_TEST):t.state.disable(r.DEPTH_TEST),r.depthRange(g[0],g[1]),r.depthMask(_),r.depthFunc(v),r.clearDepth(y),r.clearColor(b[0],b[1],b[2],b[3]),r.colorMask(x[0],x[1],x[2],x[3])}}configurePage(e,t,n){let r=this.pages.get(e.id);if(!r){let t=new Tb(this.host);t.setMaxShadowMapSize(this.maxMapSize),t.setSoftSun(!0),r={controller:t,projectionKey:``,lightingKey:``,presentationKey:``,corridor:new yn,planes:[],width:0,height:0,limited:!1,screenBounds:e.screenBounds,receiverBounds:e.bounds.clone(),groundTexelTargetMeters:e.groundTexelTargetMeters,casterBounds:new yn,contentRevision:0,casterRevision:null}}this.pages.delete(e.id),this.pages.set(e.id,r);let i=r.controller.update({...t,maxReceiverBiasMeters:n?n(e.bounds,e.groundTexelTargetMeters):t.maxReceiverBiasMeters,receiverWorldPoints:mm(e.bounds),receiverAnchorWorldPosition:e.bounds.getCenter(new G),minimumElevationMeters:e.bounds.min.y,maximumElevationMeters:e.bounds.max.y,quality:4,groundTexelFit:!0,groundTexelTargetMeters:e.groundTexelTargetMeters});if(!i)return;let a=r.controller.lights[0];a.visible=!1;let o=i.camera,s=e.receiverObjectId===void 0?`spatial-partition-v1`:`native-object-v1`,c=JSON.stringify([s,o.viewMatrixElements,o.projectionMatrixElements,o.shadowMapWidth,o.shadowMapHeight,a.shadow.bias,a.shadow.normalBias,e.bounds.min,e.bounds.max]);r.projectionKey=c,r.lightingKey=JSON.stringify([t.directionToSun,t.shadowIntensity,e.bounds.min,e.bounds.max]),r.presentationKey=JSON.stringify([s,t.directionToSun,t.shadowIntensity,e.bounds.min.x,e.bounds.min.z,e.bounds.max.x,e.bounds.max.z]),r.receiverBounds.copy(e.bounds),r.receiverObjectId=e.receiverObjectId,r.groundTexelTargetMeters=e.groundTexelTargetMeters,r.screenBounds=e.screenBounds,r.width=o.shadowMapWidth,r.height=o.shadowMapHeight,r.limited=(o.groundTexelWidthMeters??1/0)>e.groundTexelTargetMeters*1.001||(o.groundTexelHeightMeters??1/0)>e.groundTexelTargetMeters*1.001,r.casterBounds.copy(_m(e.bounds,t.directionToSun,i.casterReachMeters+e.bounds.getSize(new G).length(),Te,o.guardMeters)),r.corridor.union(r.casterBounds),r.planes=[new mt(new G(1,0,0),-e.bounds.min.x),new mt(new G(-1,0,0),e.bounds.max.x),new mt(new G(0,0,1),-e.bounds.min.z),new mt(new G(0,0,-1),e.bounds.max.z)]}invalidateCasters(e){let t=e instanceof yn?[e]:e,n=[];for(let[e,r]of this.pages)t.some(e=>r.corridor.intersectsBox(e))&&(r.contentRevision+=1,this.cache.invalidate(e),n.push(e));return n}setCasterRevision(e,t){let n=this.pages.get(e);return!n||t===null||n.casterRevision===t?!1:(n.casterRevision=t,n.contentRevision+=1,this.cache.invalidate(e),!0)}renderSample(e,t,n){this.renderSamples(e,this.activePageIds,t,n)}renderPageSample(e,t,n,r,i){return this.disposed||!this.activePageIds.has(t)?!1:this.renderSamples(e,[t],n,r,i)>0}renderPageColor(e,t){let n=this.pages.get(t);if(this.disposed||!n||!this.activePageIds.has(t))return!1;let{renderer:r,scene:i}=this,a=r.clippingPlanes,o=r.autoClear,s=i.background,c=r.shadowMap.autoUpdate,l=r.shadowMap.needsUpdate;r.autoClear=!1,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!1,r.clippingPlanes=[...a,...n.planes],i.background=null;try{let t=im(i,n.receiverObjectId,r,e,`color-only`);return t&&(this.colorPasses+=1),t}finally{r.clippingPlanes=a,r.autoClear=o,r.shadowMap.autoUpdate=c,r.shadowMap.needsUpdate=l,i.background=s}}get accumulationPages(){return[...this.activePageIds].map(e=>{let t=this.pages.get(e),n=t.controller.lights[0];return{id:e,receiverObjectId:t.receiverObjectId,contentKey:JSON.stringify([t.lightingKey,t.contentRevision]),casterRevision:t.casterRevision,presentationKey:t.presentationKey,revision:JSON.stringify([t.projectionKey,t.contentRevision,n.color.toArray(),n.intensity,n.shadow.intensity]),screenBounds:t.screenBounds.clone(),receiverBounds:t.receiverBounds.clone(),groundTexelTargetMeters:t.groundTexelTargetMeters}})}areCastersReady(e,t){let n=this.pages.get(e);return!!(n&&t(n.casterBounds))}getPageGeometry(e){let t=this.pages.get(e);return t?{casterBounds:t.casterBounds.clone(),receiverBounds:t.receiverBounds.clone(),width:t.width,height:t.height,projectionKey:t.projectionKey}:null}get supportsOpaqueAccumulation(){let e=!0;return this.scene.traverseVisible(t=>{let n=t;if(n.isMesh&&n.receiveShadow)for(let t of Array.isArray(n.material)?n.material:[n.material])t.visible&&(t.transparent||!t.depthWrite||!t.depthTest)&&(e=!1)}),e}renderSamples(e,t,n,r,i){if(this.disposed)return 0;if(this.renderer.shadowMap.type!==1)throw Error(`Shadow page cache must be recreated after changing the depth/filter format`);if(!Number.isInteger(r)||r<1||!Number.isInteger(n)||n<0||n>=r)throw RangeError(`Shadow sample must lie within its finite-disc sequence`);r!==this.activeSamples&&(this.activeSamples=r,this.updateActiveVariants());let{renderer:a,scene:o}=this,s=a.clippingPlanes,c=a.autoClear,l=o.background,u=a.getRenderTarget(),d=u?.scissor.clone(),f=u?.scissorTest,p=0;a.autoClear=!1,o.background=null;try{for(let c of t){let t=this.pages.get(c),l=t.controller.lights[0];r===1?t.controller.restoreSunDiscCenter():t.controller.applySunDiscSample(n,r);let d=JSON.stringify([c,t.projectionKey,r]),f=JSON.stringify([d,n]),m=this.cache.get(f);if(!m&&this.streamedTarget&&(this.streamedTarget.width!==t.width||this.streamedTarget.height!==t.height)&&(Eb(this.streamedTarget),this.streamedTarget=null),l.shadow.map=m??this.streamedTarget,m||(this.streamedTarget=null),l.shadow.needsUpdate=!m,l.visible=!0,a.clippingPlanes=[...s,...t.planes],u){let{x:e,y:n,z:r,w:o}=i??t.screenBounds,s=Math.floor(e*u.width),c=Math.floor(n*u.height);u.scissor.set(s,c,Math.ceil((e+r)*u.width)-s,Math.ceil((n+o)*u.height)-c),u.scissorTest=!0,a.setRenderTarget(u)}try{if(im(o,t.receiverObjectId,a,e)&&(this.colorPasses+=1,p+=1),!m&&l.shadow.map){this.depthRenders+=1;let e=l.shadow.map;this.cache.admit(f,c,e,d)||(this.streamedTarget=e)}}catch(e){throw!m&&l.shadow.map&&Eb(l.shadow.map),e}finally{l.visible=!1,l.shadow.map=null}}}finally{a.clippingPlanes=s,a.autoClear=c,o.background=l,u&&d&&(u.scissor.copy(d),u.scissorTest=f??!1,a.setRenderTarget(u))}return p}get stats(){let e=[...this.activePageIds].map(e=>this.pages.get(e));return{pages:e.length,cachedSamplePages:this.cache.count,cacheBytes:this.cache.bytes,scratchBytes:this.reservedBytes,hits:this.cache.hits,misses:this.cache.misses,depthRenders:this.depthRenders,colorPasses:this.colorPasses,limitedPages:e.filter(e=>e.limited).length,dimensions:e.map(e=>`${e.width}×${e.height}`)}}clearCache(){this.cache.clear();for(let e of this.pages.values())e.contentRevision+=1}updateActiveVariants(){this.cache.setActiveVariants(new Set([...this.activePageIds].flatMap(e=>[...new Set([1,this.activeSamples])].map(t=>JSON.stringify([e,this.pages.get(e).projectionKey,t])))))}get pageLevels(){return[...this.activePageIds].map(e=>{let t=this.pages.get(e);return{id:e,level:Math.max(0,Math.round(Math.log2(this.maxMapSize/Math.max(t.width,t.height)))),width:t.width,height:t.height}})}dispose(){if(!this.disposed){this.disposed=!0,this.cache.clear(),this.streamedTarget&&Eb(this.streamedTarget),this.streamedTarget=null,this.prewarmSink?.dispose(),this.prewarmSink=null,this.clearPrewarmView(),this.scratchBytes=0;for(let e of this.pages.values())e.controller.dispose();this.pages.clear(),this.activePageIds.clear()}}},a8=async({pages:e,signal:t,prepare:n,render:r,yieldToInput:i})=>{let a=0,o=0,s=0,c=!1;try{for(let l of e){if(t.aborted)break;if(l.cachedSamples>=l.samples){a+=1;continue}if(!l.canPrewarm){c=!0;continue}if(await i(t),t.aborted)break;let e=await n(l,t);try{if(t.aborted)break;if(!e.covered||!e.isCurrent()){o+=1;continue}let n=Math.min(l.samples,l.sampleBudget);n<l.samples&&(c=!0);for(let o=l.cachedSamples;o<n&&(await i(t),!t.aborted&&e.isCurrent());o+=1){let n=r(l.id,e.group,t);if(s+=n.rendered,n.complete){a+=1;break}if(n.budgetLimited){c=!0;break}if(n.aborted||!n.rendered)break}}finally{e.dispose()}}}catch(e){if(!t.aborted)throw e}return{offered:e.length,completed:a,skippedCoverage:o,renderedSamples:s,budgetLimited:c,aborted:t.aborted}},o8=e=>{let t=globalThis.scheduler;return t?.postTask?t.postTask(()=>void 0,{priority:`background`,delay:0,signal:e}):Promise.reject(Error(`Background scheduler unavailable`))},s8=({getRequest:e})=>{let t=!1,n=null,r=null,i=!1,a=()=>{i=!1,r?.abort()},o=()=>{if(!t){if(r)i=!0;else try{let a=globalThis.scheduler;if(typeof a?.postTask!=`function`)return;let s=e();if(!s||s.key===n)return;n=s.key;let c=new AbortController;r=c;let l=!1,u=()=>{if(r!==c||l)return;r=null;let e=i;i=!1,e&&o()};try{a.postTask(async()=>{if(t||c.signal.aborted)return;let n=e();if(n&&n.key===s.key){l=!0;try{await n.run(c.signal)}finally{l=!1,u()}}},{priority:`background`,delay:150,signal:c.signal}).then(u,u)}catch{u()}}catch{}}};return{onSettled:o,cancel:a,dispose(){t=!0,a()}}},c8=(e,t,n)=>JSON.stringify([e.matrixWorldInverse.elements,e.projectionMatrix.elements,t,n]),l8=(e,t)=>{if(!Number.isFinite(t)||t<e.length*8)throw RangeError(`Capture budget must fit at least one scalar/depth pixel per page`);let n=[...e].sort((e,t)=>e.id<t.id?-1:+(e.id>t.id)).map(({id:e,plan:t,screenArea:n})=>({id:e,plan:t,width:t.width,height:t.height,weight:2**Math.floor(Math.log2(Math.max(1/65536,Math.min(1,n))))})),r=n.reduce((e,t)=>e+t.width*t.height,0);for(;r*8>t;){let e;for(let t of n)(t.width!==1||t.height!==1)&&(!e||t.width*t.height/t.weight>e.width*e.height/e.weight)&&(e=t);if(!e)break;let t=e.width*e.height;e.width>=e.height&&e.width>1?e.width/=2:e.height/=2,r-=t-e.width*e.height}return new Map(n.map(({id:e,plan:t,width:n,height:r})=>[e,n===t.width&&r===t.height?t:{...t,width:n,height:r,limited:!0,key:c8(t.camera,n,r)}]))},u8=(e,t,n)=>{let{groundTexelTargetMeters:r,maximumDimension:i,maximumPixels:a}=n;if(e.isEmpty()||![...e.min.toArray(),...e.max.toArray(),...t.toArray()].every(Number.isFinite)||!(r>0&&Number.isFinite(r))||!(i>=1&&Number.isFinite(i))||!(a>=1&&Number.isFinite(a)))throw RangeError(`Receiver capture requires finite bounds and positive allocation limits`);let o=e.getCenter(new G),s=e.getSize(new G).length()*.5,c=Math.max(.001,s*.001),l=new F;l.quaternion.copy(t).normalize(),l.position.copy(o).add(new G(0,0,s+c+1).applyQuaternion(l.quaternion)),l.updateMatrixWorld(!0);let u=new yn().setFromPoints(mm(e).map(e=>e.applyMatrix4(l.matrixWorldInverse)));l.left=u.min.x-c,l.right=u.max.x+c,l.bottom=u.min.y-c,l.top=u.max.y+c,l.near=Math.max(.001,-u.max.z-c),l.far=Math.max(l.near+.001,-u.min.z+c),l.updateProjectionMatrix();let d=e=>2**Math.ceil(Math.log2(Math.max(1,e/r))),f=d(l.right-l.left),p=d(l.top-l.bottom),m=2**Math.floor(Math.log2(i)),h=Math.min(f,m),g=Math.min(p,m);for(;h*g>a;)h>=g&&h>1?h/=2:g/=2;return{camera:l,width:h,height:g,limited:h<f||g<p,key:c8(l,h,g)}},d8=e=>new he().setFromRotationMatrix(new W().extractRotation(e.matrixWorld)),f8={namespace:`shadow-corridor-visibility`,schema:`visibility-depth-world-basis-v1`,maximumPayloadBytes:32*1024**2,maximumRecordBytes:33*1024**2,maximumIdentityCharacters:65536},p8={read:`read`,write:`write`,writePacked:`write-packed`},m8=e=>{if(!e||!Number.isInteger(e.samples)||e.samples<1||e.samples>4096)return null;let t=[e.source,e.dateTime,e.corridor,e.resolution,e.geometryFingerprint];return t.some(e=>typeof e!=`string`||e.length===0)||t.reduce((e,t)=>e+t.length,0)>f8.maximumIdentityCharacters?null:JSON.stringify([f8.schema,...t,e.samples])},h8=(e,t)=>Array.isArray(e)&&e.length===t&&e.every(Number.isFinite),g8=e=>{if(!e||typeof e!=`object`)return!1;let t=e,n=t.width*t.height;return Number.isSafeInteger(t.width)&&t.width>0&&Number.isSafeInteger(t.height)&&t.height>0&&Number.isSafeInteger(n)&&n*8<=f8.maximumPayloadBytes&&h8(t.captureMatrix,16)&&h8(t.worldBasis,16)&&h8(t.crop,4)&&t.crop[0]>=0&&t.crop[1]>=0&&t.crop[2]>0&&t.crop[3]>0&&t.crop[0]+t.crop[2]<=1.000001&&t.crop[1]+t.crop[3]<=1.000001},_8=e=>{if(!g8(e))return!1;let t=e,n=t.width*t.height;return t.visibility instanceof Float32Array&&t.visibility.length===n&&t.depth instanceof Float32Array&&t.depth.length===n},v8=e=>{if(!g8(e))return!1;let t=e;return t.rgba instanceof Float32Array&&t.rgba.length===t.width*t.height*4},y8=64,b8=256*1024**2,x8=b8,S8=128*1024**2,C8=8,w8=32*1024**2,T8=4,E8=e=>{e.target?(e.target.depthTexture?.dispose(),e.target.dispose()):(e.visibility.dispose(),e.depth.dispose())},ex=(e,t)=>e.elements.every((e,n)=>Number.isFinite(e)&&Math.abs(e-t.elements[n])<=1e-10*Math.max(1,Math.abs(e))),tx=class{renderer;captures=new Map;visiblePageIds=new Set;samples=0;replayCount=0;matchingPages=0;persistence;persistenceGeneration=0;disposed=!1;restoreAttempts=new Set;pendingRestores=new Map;restoreRequests=new Map;pendingWrites=new Map;persistenceOffers=new WeakMap;persistenceAttempted=new WeakSet;persistenceTimer=null;readbackBusy=!1;readbackBytes=0;packMaterial=new en({uniforms:{visibility:{value:null},depth:{value:null}},vertexShader:`varying vec2 uvCopy; void main() { uvCopy = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`uniform sampler2D visibility; uniform sampler2D depth; varying vec2 uvCopy; void main() { gl_FragColor = vec4(texture2D(visibility, uvCopy).r, texture2D(depth, uvCopy).r, 0.0, 1.0); }`,depthTest:!1,depthWrite:!1,blending:0,toneMapped:!1});materials=new Map;unsupportedMaterials=new WeakSet;captureSupported=!0;contentRevision=0;get revision(){return this.contentRevision}get supportsCapture(){return this.captureSupported}copyScene=new or;copyCamera=new Cn;copyMaterial=new en({uniforms:{source:{value:null},crop:{value:new ua}},vertexShader:`varying vec2 uvCopy; void main() { uvCopy = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`uniform sampler2D source; uniform vec4 crop; varying vec2 uvCopy; void main() { gl_FragColor = vec4(texture2D(source, crop.xy + uvCopy * crop.zw).r, 0.0, 0.0, 1.0); }`,depthTest:!1,depthWrite:!1,blending:0,toneMapped:!1});copyQuad=new dt(new vt(2,2),this.copyMaterial);downsampleMaterial=new en({uniforms:{source:{value:null},depth:{value:null},texel:{value:new wn}},vertexShader:`varying vec2 uvCopy; void main() { uvCopy = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`uniform sampler2D source; uniform sampler2D depth;
      uniform vec2 texel; varying vec2 uvCopy;
      void main() {
        vec2 d = texel * 0.25;
        float visibility = (texture2D(source, uvCopy + d).r
          + texture2D(source, uvCopy - d).r
          + texture2D(source, uvCopy + vec2(d.x, -d.y)).r
          + texture2D(source, uvCopy + vec2(-d.x, d.y)).r) * 0.25;
        gl_FragColor = vec4(visibility, 0.0, 0.0, 1.0);
        gl_FragDepth = texture2D(depth, uvCopy).r;
      }`,depthTest:!0,depthFunc:1,depthWrite:!0,blending:0,toneMapped:!1});uniforms={carmaCaptureVisibility:{value:!1},carmaRetainedEnabled:{value:!1},carmaRetainedColor:{value:null},carmaRetainedDepth:{value:null},carmaRetainedMatrix:{value:new W},carmaRetainedCrop:{value:new ua(0,0,1,1)},carmaRetainedCount:{value:0},carmaRetainedBounds:{value:Array.from({length:y8},()=>new ua)}};constructor(e){this.renderer=e,this.copyQuad.frustumCulled=!1,this.copyScene.add(this.copyQuad)}get memoryBytes(){return[...this.captures.values()].reduce((e,t)=>e+t.bytes,this.readbackBytes)}getCapturedSize(e){let t=this.captures.get(e);return t?{width:t.width,height:t.height,samples:t.samples}:null}get stats(){return{pages:this.captures.size,samples:this.samples,matchingPages:this.matchingPages,replays:this.replayCount,bytes:this.memoryBytes}}beginFrame(e=[]){this.matchingPages=0,this.visiblePageIds=new Set(e.map(e=>e.id)),this.schedulePersistence()}has(e,t){let n=this.captures.get(e.id);if(!this.canReplay(e)||n?.casterRevision!==e.casterRevision)return!1;if(n&&n.samples>1&&n.samples>=t&&e.captureSize&&e.presentationKey&&n.crop.x===0&&n.crop.y===0&&n.crop.z===1&&n.crop.w===1)return n.width>=e.captureSize.width&&n.height>=e.captureSize.height;if(n?.restored){let r=this.restoreRequests.get(e.id),i=this.persistence?.identity(e,t);if(e.ready===!1||!r?.expected||!i||m8(i)!==n.persistentKey||!ex(n.matrix,r.expected))return!1;let a=e.screenBounds,o=n.crop;if(o.x>a.x+1e-6||o.y>a.y+1e-6||o.x+o.z<a.x+a.z-1e-6||o.y+o.w<a.y+a.w-1e-6)return!1}return n?.revision===(e.contentKey??e.revision)&&n.samples===t}hasAtLeast(e,t){let n=this.captures.get(e.id);return!!(n&&n.samples>=t&&this.has(e,n.samples))}downsample(e,t,n){if(!Number.isInteger(t)||!Number.isInteger(n)||t<1||n<1)return!1;let r=this.captures.get(e.id);if(!r||!this.canReplay(e))return!1;let i=Math.max(t,Math.ceil(r.width/2)),a=Math.max(n,Math.ceil(r.height/2));if(i>r.width||a>r.height||i*a>=r.width*r.height)return!1;let o=new xa(i,a,{type:v,format:ii,minFilter:vi,magFilter:vi,depthTexture:new Ce(i,a,Er),samples:0}),s=this.renderer,c=s.getRenderTarget(),l=s.getActiveCubeFace(),u=s.getActiveMipmapLevel(),d=s.getViewport(new ua),f=s.getScissor(new ua),p=s.getScissorTest(),m=s.autoClear;try{s.initRenderTarget(o),this.downsampleMaterial.uniforms.source.value=r.visibility,this.downsampleMaterial.uniforms.depth.value=r.depth,this.downsampleMaterial.uniforms.texel.value.set(1/i,1/a),this.copyQuad.material=this.downsampleMaterial,s.autoClear=!1,s.setRenderTarget(o),s.setViewport(new ua(0,0,i,a)),s.setScissorTest(!1),s.render(this.copyScene,this.copyCamera)}catch(e){throw o.depthTexture?.dispose(),o.dispose(),e}finally{this.copyQuad.material=this.copyMaterial,s.setRenderTarget(c,l,u),s.setViewport(d),s.setScissor(f),s.setScissorTest(p),s.autoClear=m}return this.captures.set(e.id,{...r,target:o,visibility:o.texture,depth:o.depthTexture,width:i,height:a,bytes:i*a*8}),this.pendingWrites.delete(e.id),E8(r),this.contentRevision+=1,!0}isRestorePending(e,t){let n=this.pendingRestores.get(e.id);if(!n||n.samples!==t)return!1;let r=this.persistence?.identity(e,t);return!!(r&&m8(r)===n.key)}setPersistence(e){this.persistence!==e&&(this.cancelPendingPersistence(),this.persistence=e)}cancelPendingPersistence(){this.persistence?.cache.cancelPending(),this.persistenceGeneration+=1,this.restoreAttempts.clear(),this.pendingRestores.clear(),this.restoreRequests.clear(),this.pendingWrites.clear(),this.persistenceOffers=new WeakMap,this.persistenceAttempted=new WeakSet,this.persistenceTimer!==null&&clearTimeout(this.persistenceTimer),this.persistenceTimer=null}beginSolarTransition(){this.cancelPendingPersistence()}canPresent(e){return this.canReplay(e)}prepareRestore(e,t,n){if(this.disposed)return;if(this.restoreRequests.set(e.id,{page:e,samples:t,expected:n?.clone()}),this.restoreRequests.size>128){for(let t of this.restoreRequests.keys())if(t!==e.id&&!this.visiblePageIds.has(t)){this.restoreRequests.delete(t);break}}let r=this.persistence;if(!r?.cache.enabled||r.cache.busy||e.ready===!1||this.hasAtLeast(e,t))return;let i=r.identity(e,t),a=i&&m8(i);if(!i||!a||this.restoreAttempts.has(a))return;this.restoreAttempts.add(a),this.restoreAttempts.size>256&&this.restoreAttempts.delete(this.restoreAttempts.values().next().value);let o=this.persistenceGeneration,s=this.captures.get(e.id);this.pendingRestores.set(e.id,{key:a,samples:t}),r.cache.read(i).then(n=>{let i=this.restoreRequests.get(e.id),c=i&&r.identity(i.page,t);if(!n||this.disposed||this.persistenceGeneration!==o||this.persistence!==r||!i||i.page.ready===!1||!c||m8(c)!==a||this.captures.get(e.id)!==s)return;let l=new W().fromArray(n.worldBasis),u=r.worldBasis();if(!l.elements.every(Number.isFinite)||l.determinant()===0||!u.elements.every(Number.isFinite)||u.determinant()===0)return;let d=new W().fromArray(n.captureMatrix).multiply(l.invert()).multiply(u),f=[...new Set([n.visibility.buffer,n.depth.buffer])].reduce((e,t)=>e+t.byteLength,0),p=n.width*n.height*C8+f;if(!this.admit(e.id,p))return;let m=new va(n.visibility,n.width,n.height,ii,v),h=new va(n.depth,n.width,n.height,ii,v);for(let e of[m,h])e.minFilter=vi,e.magFilter=vi,e.generateMipmaps=!1,e.needsUpdate=!0;s&&E8(s),this.captures.delete(e.id),this.captures.set(e.id,{target:null,visibility:m,depth:h,width:n.width,height:n.height,bytes:p,restored:!0,persistentKey:a,persistentIdentity:n.identity,revision:i.page.contentKey??i.page.revision,casterRevision:i.page.casterRevision,presentationKey:i.page.presentationKey??i.page.contentKey??i.page.revision,samples:n.identity.samples,matrix:d,crop:new ua().fromArray(n.crop)}),this.samples=n.identity.samples,this.contentRevision+=1}).catch(()=>void 0).finally(()=>{!this.disposed&&o===this.persistenceGeneration&&(this.pendingRestores.get(e.id)?.key===a&&this.pendingRestores.delete(e.id),r.requestRepaint?.(),this.schedulePersistence())})}admit(e,t,n=!1){let r=x8+(n?Math.min(this.captures.get(e)?.bytes??0,S8):0);for(let[n,i]of this.captures){if(t+this.memoryBytes<=r)break;n===e||this.visiblePageIds.has(n)||(E8(i),this.captures.delete(n),this.contentRevision+=1,this.pendingWrites.delete(n))}return t+this.memoryBytes<=r}publish(e,t,n,r,i){if(!this.captureSupported)return!1;let a=r.screenBounds,o=Math.max(0,Math.floor(a.x*e.width)),s=Math.max(0,Math.floor(a.y*e.height)),c=Math.min(e.width,Math.ceil((a.x+a.z)*e.width)),l=Math.min(e.height,Math.ceil((a.y+a.w)*e.height)),u=c-o,d=l-s,f=u*d*C8;if(u<=0||d<=0||f>x8||!t.depthTexture||!this.admit(r.id,f,!0))return!1;let p=this.renderer,m=p.getRenderTarget(),h=p.getActiveCubeFace(),g=p.getActiveMipmapLevel(),_=p.getViewport(new ua),y=p.getScissor(new ua),b=p.getScissorTest(),x=p.autoClear,S=new xa(u,d,{type:v,format:ii,minFilter:vi,magFilter:vi,depthTexture:new Ce(u,d,Er),samples:0});try{p.initRenderTarget(S);let n=new dn(new wn(o,s),new wn(c,l));this.copyMaterial.uniforms.source.value=e.texture,this.copyMaterial.uniforms.crop.value.set(o/e.width,s/e.height,u/e.width,d/e.height),p.autoClear=!1,p.setRenderTarget(S),p.setViewport(new ua(0,0,u,d)),p.setScissorTest(!1),p.render(this.copyScene,this.copyCamera),p.copyTextureToTexture(t.depthTexture,S.depthTexture,n)}catch(e){throw S.depthTexture?.dispose(),S.dispose(),e}finally{p.setRenderTarget(m,h,g),p.setViewport(_),p.setScissor(y),p.setScissorTest(b),p.autoClear=x}let C=this.captures.get(r.id);C&&E8(C),this.samples=i,this.captures.delete(r.id);let w={target:S,visibility:S.texture,depth:S.depthTexture,width:u,height:d,bytes:f,restored:!1,revision:r.contentKey??r.revision,casterRevision:r.casterRevision,samples:i,presentationKey:r.presentationKey??r.contentKey??r.revision,matrix:new W().multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),crop:new ua(o/e.width,s/e.height,u/e.width,d/e.height)};return this.captures.set(r.id,w),this.contentRevision+=1,this.queuePersistence(r,w),!0}queuePersistence(e,t){let n=this.persistence;if(!n?.cache.enabled||e.ready===!1||this.disposed)return;let r=n.identity(e,t.samples),i=r&&m8(r),a=n.worldBasis();!r||r.samples!==t.samples||!i||!a.elements.every(Number.isFinite)||a.determinant()===0||t.width*t.height*16>w8||(this.pendingWrites.delete(e.id),this.persistenceOffers.set(t,{page:e,capture:t,identity:r,key:i,worldBasis:[...a.elements]}),this.schedulePersistence())}schedulePersistence(){if(!(this.disposed||this.persistenceTimer!==null||this.readbackBusy||!this.persistence?.cache.enabled||this.persistence.cache.busy)){for(let[e,t]of this.pendingWrites)this.captures.get(e)!==t.capture&&this.pendingWrites.delete(e);for(let e of[!0,!1])for(let[t,n]of this.captures){if(this.pendingWrites.size>=T8)break;let r=this.persistenceOffers.get(n);this.visiblePageIds.has(t)===e&&r&&!this.persistenceAttempted.has(n)&&!this.pendingWrites.has(t)&&this.pendingWrites.set(t,r)}this.pendingWrites.size!==0&&(this.persistenceTimer=setTimeout(()=>{this.persistenceTimer=null,this.persistNextCapture()},0))}}persistNextCapture(){let e=this.persistence;if(this.disposed||this.readbackBusy||!e?.cache.enabled||e.cache.busy||typeof this.renderer.readRenderTargetPixelsAsync!=`function`)return;let t=[...this.pendingWrites.entries()].find(([e,t])=>this.captures.get(e)===t.capture);if(!t){this.pendingWrites.clear();return}let[n,r]=t,a=this.restoreRequests.get(n)?.page??r.page,o=e.identity(a,r.capture.samples);if(a.ready===!1||!o||m8(o)!==r.key){this.pendingWrites.delete(n),this.persistenceAttempted.add(r.capture),this.schedulePersistence();return}let{capture:s}=r,c=s.width*s.height*16;if(c>w8||this.memoryBytes+c*2>x8){this.pendingWrites.delete(n),this.persistenceAttempted.add(s),this.schedulePersistence();return}let l=this.persistenceGeneration,u={target:null,pixels:null,reading:null},d=()=>{let e=this.renderer,t=e.getRenderTarget(),n=e.getActiveCubeFace(),r=e.getActiveMipmapLevel(),a=e.getViewport(new ua),o=e.getScissor(new ua),c=e.getScissorTest(),l=e.autoClear,d=this.copyQuad.material;try{u.target=new xa(s.width,s.height,{format:i,type:v,depthBuffer:!1,minFilter:vi,magFilter:vi}),e.initRenderTarget(u.target),u.pixels=new Float32Array(s.width*s.height*4),this.packMaterial.uniforms.visibility.value=s.visibility,this.packMaterial.uniforms.depth.value=s.depth,this.copyQuad.material=this.packMaterial,e.autoClear=!1,e.setRenderTarget(u.target),e.setViewport(new ua(0,0,s.width,s.height)),e.setScissorTest(!1),e.render(this.copyScene,this.copyCamera),u.reading=e.readRenderTargetPixelsAsync(u.target,0,0,s.width,s.height,u.pixels)}finally{this.copyQuad.material=d,e.setRenderTarget(t,n,r),e.setViewport(a),e.setScissor(o),e.setScissorTest(c),e.autoClear=l}};try{if(e.runIdleRender){if(!e.runIdleRender(d)&&!u.target)return}else d()}catch{u.target?.dispose(),this.pendingWrites.delete(n),this.persistenceAttempted.add(s),this.schedulePersistence();return}if(!u.reading||!u.target||!u.pixels){u.target?.dispose();return}let f=u.target,p=u.pixels;this.pendingWrites.delete(n),this.persistenceAttempted.add(s),this.readbackBusy=!0,this.readbackBytes=c*2,u.reading.then(async()=>{let t=this.restoreRequests.get(n)?.page??r.page,i=e.identity(t,s.samples);!this.disposed&&l===this.persistenceGeneration&&this.persistence===e&&t.ready!==!1&&i&&m8(i)===r.key&&await e.cache.writePacked(r.identity,{width:s.width,height:s.height,rgba:p,captureMatrix:[...s.matrix.elements],crop:s.crop.toArray(),worldBasis:r.worldBasis})}).catch(()=>void 0).finally(()=>{f.dispose(),this.readbackBusy=!1,this.readbackBytes=0,this.disposed||(e.requestRepaint?.(),this.schedulePersistence())})}canReplay(e){let t=this.captures.get(e.id);if(!t||t.presentationKey!==(e.presentationKey??e.contentKey??e.revision))return!1;if(t.restored){let n=this.persistence?.identity(e,t.samples),r=t.persistentIdentity;if(e.captureSize&&r)return!!(n&&n.source===r.source&&n.dateTime===r.dateTime&&n.corridor===r.corridor&&n.geometryFingerprint===r.geometryFingerprint&&n.samples===r.samples);if(!n||m8(n)!==t.persistentKey)return!1}return!0}activate(e){let t=this.captures.get(e.id);this.captures.delete(e.id),this.captures.set(e.id,t),this.uniforms.carmaRetainedMatrix.value.copy(t.matrix),this.uniforms.carmaRetainedCrop.value.copy(t.crop),this.uniforms.carmaRetainedColor.value=t.visibility,this.uniforms.carmaRetainedDepth.value=t.depth,this.matchingPages+=1,this.replayCount+=1,this.uniforms.carmaRetainedCount.value=1;let n=e.receiverBounds;this.uniforms.carmaRetainedBounds.value[0].set(n.min.x,n.min.z,n.max.x,n.max.z),this.uniforms.carmaRetainedEnabled.value=!0}renderNative(e,t,n){if(t.length===0)return n(),new Set;this.configureScene(e);let r=new Map(t.filter(e=>e.receiverObjectId!==void 0&&this.canPresent(e)).map(e=>[e.receiverObjectId,e])),i=[],a=new Map;e.traverseVisible(e=>{let t=e,n;if(t.isMesh){for(let e=t;e&&!(n=r.get(e.id));e=e.parent);i.push({mesh:t,page:n});for(let e of Array.isArray(t.material)?t.material:[t.material]){let t=a.get(e);t||a.set(e,t=new Set),t.add(n?.id)}}});let o=new Set;for(let e of a.values())if(!(e.size<2))for(let t of e)t!==void 0&&o.add(t);let s=new Set,c=[];for(let{mesh:e,page:t}of i){let n=e.onBeforeRender,r=t!==void 0&&!o.has(t.id);e.onBeforeRender=(...i)=>{n.call(e,...i),this.uniforms.carmaRetainedEnabled.value=!1,r&&this.activate(t)},r&&s.add(t.id),c.push(()=>{e.onBeforeRender=n})}this.uniforms.carmaRetainedEnabled.value=!1;try{return n(),s}finally{this.uniforms.carmaRetainedEnabled.value=!1;for(let e of c)e()}}render(e,t,n,r){if(!this.canPresent(t))return r();this.configureScene(e),this.activate(t);try{return r()}finally{this.uniforms.carmaRetainedEnabled.value=!1}}capture(e,t){this.captureSupported=!0,this.configureScene(e),this.uniforms.carmaCaptureVisibility.value=!0;try{return t()}finally{this.uniforms.carmaCaptureVisibility.value=!1}}configureScene(e){e.traverseVisible(e=>{let t=e;if(t.isMesh&&t.receiveShadow){if(t.isInstancedMesh||t.isSkinnedMesh)this.captureSupported=!1;else for(let e of Array.isArray(t.material)?t.material:[t.material])this.unsupportedMaterials.has(e)&&(this.captureSupported=!1),!(e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial)||e.transparent?this.captureSupported=!1:this.materials.has(e)||this.configure(e)}})}configure(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey,r=this.uniforms,i=(n,i)=>{t.call(e,n,i);let a=/getShadow\( directionalShadowMap\[ i \][^;]+?\)/;if(!n.vertexShader.includes(`#include <common>`)||!n.vertexShader.includes(`#include <project_vertex>`)||!n.fragmentShader.includes(`#include <common>`)||!n.fragmentShader.includes(`#include <lights_fragment_begin>`)||!n.fragmentShader.includes(`#include <dithering_fragment>`)||!a.test(li.lights_fragment_begin)){this.unsupportedMaterials.add(e),this.captureSupported=!1;return}this.unsupportedMaterials.delete(e),Object.assign(n.uniforms,r),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
uniform mat4 carmaRetainedMatrix;
varying vec4 vCarmaRetainedClip;
varying vec2 vCarmaRetainedWorld;
`).replace(`#include <project_vertex>`,`#include <project_vertex>
vec4 retainedWorld = modelMatrix * vec4(transformed, 1.0);
vCarmaRetainedClip = carmaRetainedMatrix * retainedWorld;
vCarmaRetainedWorld = retainedWorld.xz;
`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
uniform bool carmaRetainedEnabled;
uniform bool carmaCaptureVisibility;
uniform sampler2D carmaRetainedColor;
uniform sampler2D carmaRetainedDepth;
uniform vec4 carmaRetainedCrop;
uniform int carmaRetainedCount;
uniform vec4 carmaRetainedBounds[${y8}];
varying vec4 vCarmaRetainedClip;
varying vec2 vCarmaRetainedWorld;
float carmaRetainedCoverage(float fallbackCoverage) {
  vec3 ndc = vCarmaRetainedClip.xyz / vCarmaRetainedClip.w;
  vec2 uv = ndc.xy * 0.5 + 0.5;
  uv = (uv - carmaRetainedCrop.xy) / carmaRetainedCrop.zw;
  if (!carmaRetainedEnabled || carmaCaptureVisibility || vCarmaRetainedClip.w <= 0.0) return fallbackCoverage;
  bool owned = false;
  for (int i = 0; i < ${y8}; i++) {
    if (i >= carmaRetainedCount) break;
    vec4 b = carmaRetainedBounds[i];
    if (vCarmaRetainedWorld.x >= b.x && vCarmaRetainedWorld.y >= b.y &&
        vCarmaRetainedWorld.x < b.z && vCarmaRetainedWorld.y < b.w) owned = true;
  }
  if (owned && all(greaterThanEqual(uv, vec2(0.0))) && all(lessThanEqual(uv, vec2(1.0)))) {
    float depth = texture2D(carmaRetainedDepth, uv).r;
    // Depth is only a capture-coverage marker. Per-fragment depth matching
    // rejected valid triangle-edge samples and exposed hard-shadow patches.
    // Baked visibility intentionally survives observer motion; see
    // BAKED-VISIBILITY-20260909 in three/TILED_SHADOW_PAGES.md.
    if (depth < 1.0) {
      return texture2D(carmaRetainedColor, uv).r;
    }
  }
  return fallbackCoverage;
}
`);let o=li.lights_fragment_begin.replace(a,e=>`(carmaCapturedCoverage = ${e}, carmaRetainedCoverage(carmaCapturedCoverage))`);n.fragmentShader=n.fragmentShader.replace(`#include <lights_fragment_begin>`,`float carmaCapturedCoverage = 1.0;
${o}`).replace(`#include <dithering_fragment>`,`#include <dithering_fragment>
if (carmaCaptureVisibility) gl_FragColor.rgb = vec3(carmaCapturedCoverage);`)},a=()=>`${n.call(e)}|retained-corridor-visibility-v4`;e.onBeforeCompile=i,e.customProgramCacheKey=a,e.needsUpdate=!0;let o=()=>{e.onBeforeCompile===i&&(e.onBeforeCompile=t),e.customProgramCacheKey===a&&(e.customProgramCacheKey=n),e.removeEventListener(`dispose`,s),e.needsUpdate=!0},s=()=>{o(),this.materials.delete(e)};e.addEventListener(`dispose`,s),this.materials.set(e,o)}dispose(){this.disposed=!0,this.setPersistence(void 0);for(let e of this.captures.values())E8(e);this.captures.clear(),this.uniforms.carmaRetainedEnabled.value=!1,this.uniforms.carmaRetainedColor.value=null,this.uniforms.carmaRetainedDepth.value=null,this.copyQuad.geometry.dispose(),this.copyMaterial.dispose(),this.downsampleMaterial.dispose(),this.packMaterial.dispose();for(let e of this.materials.values())e();this.materials.clear()}},nx=64,rx=512*1024**2,ix={inactive:`inactive`,dimensions:`dimensions`,budget:`budget`,msaa:`msaa`,format:`format`,receivers:`receivers`,pages:`pages`,renderer:`renderer`,disposed:`disposed`},ax=`
  out vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,ox=`
  layout(location = 0) out highp vec4 outColor;
  in vec2 vUv;
  uniform sampler2D tPrevious;
  uniform sampler2D tReference;
  uniform sampler2D tReferenceDepth;
  uniform sampler2D tSample;
  uniform sampler2D tSampleDepth;
  uniform mat4 uInverseViewProjection;
  uniform vec4 uBounds[${nx}];
  uniform int uBoundsCount;
  uniform bool uRefresh;
  uniform bool uResetAll;
  uniform float uWeights[${nx}];
  void main() {
    vec4 reference = texture(tReference, vUv);
    float depth = texture(tReferenceDepth, vUv).r;
    if (uResetAll || depth >= 1.0) {
      outColor = reference;
      return;
    }
    vec4 position = uInverseViewProjection * vec4(vUv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
    vec2 world = position.xz / position.w;
    bool owned = false;
    float weight = 0.0;
    for (int i = 0; i < ${nx}; i++) {
      if (i >= uBoundsCount) break;
      vec4 bounds = uBounds[i];
      if (world.x >= bounds.x && world.y >= bounds.y &&
        world.x < bounds.z && world.y < bounds.w) {
        owned = true;
        weight = uWeights[i];
        break;
      }
    }
    vec4 previous = texture(tPrevious, vUv);
    if (!owned) {
      outColor = previous;
    } else if (uRefresh) {
      outColor = reference;
    } else {
      float sampleDepth = texture(tSampleDepth, vUv).r;
      // Screen rectangles overlap. Only the camera's nearest actual surface
      // belongs to this update, never a hidden receiver from another page.
      outColor = abs(sampleDepth - depth) <= 0.000001
        ? mix(previous, texture(tSample, vUv), weight)
        : previous;
    }
  }
`,sx=class{renderer;fullscreenScene=new or;fullscreenCamera=new F(-1,1,1,-1,0,1);blendMaterial=new en({glslVersion:gr,vertexShader:ax,fragmentShader:ox,uniforms:{tPrevious:{value:null},tReference:{value:null},tReferenceDepth:{value:null},tSample:{value:null},tSampleDepth:{value:null},uInverseViewProjection:{value:new W},uBounds:{value:Array.from({length:nx},()=>new ua)},uBoundsCount:{value:0},uRefresh:{value:!1},uResetAll:{value:!1},uWeights:{value:new Float32Array(nx).fill(1)}},depthTest:!1,depthWrite:!1,blending:0});compositeMaterial=new en({glslVersion:gr,vertexShader:ax,fragmentShader:`
#include <common>
#include <dithering_pars_fragment>
  layout(location = 0) out highp vec4 outColor;
  in vec2 vUv;
  uniform sampler2D tColor;
  uniform sampler2D tDepth;
  uniform bool uOutputDither;
  void main() {
    vec4 color = texture(tColor, vUv);
    if (color.a < 0.004) discard;
    #ifdef TONE_MAPPING
      color.rgb = toneMapping(color.rgb);
    #endif
    outColor = linearToOutputTexel(color);
    #ifdef DITHERING
      if (uOutputDither) outColor.rgb = dithering(outColor.rgb);
    #endif
    gl_FragDepth = texture(tDepth, vUv).r;
  }
`,uniforms:{tColor:{value:null},tDepth:{value:null},uOutputDither:{value:!1}},dithering:!0,transparent:!0,blending:1,depthTest:!0,depthFunc:1,depthWrite:!0});quad=new dt(new vt(2,2),this.blendMaterial);referenceTarget=null;sampleTarget=null;readTarget=null;writeTarget=null;pages=new Map;stateKey=``;targetKey=``;cursor=0;totalSamples=1;broken=!1;disposed=!1;allocatedBytes=0;lastFallbackReason=null;presentation;publishedStateKeys=new Map;publicationRetryMs=250;ownsPresentation;constructor(e,t){this.renderer=e,this.ownsPresentation=t===void 0,this.presentation=t??new tx(e),this.quad.frustumCulled=!1,this.fullscreenScene.add(this.quad)}get pageProgress(){return[...this.pages].map(([e,t])=>({id:e,samples:t.samples,totalSamples:this.totalSamples,ready:t.page.ready!==!1,published:this.publishedStateKeys.get(e)===JSON.stringify([this.stateKey,t.page.revision])}))}get memoryBytes(){return this.allocatedBytes+this.presentation.memoryBytes}get fallbackReason(){return this.lastFallbackReason}render(e,t,n){if(this.disposed)return this.fallback(ix.disposed);if(this.broken)return this.fallback(ix.renderer);if(!n.active)return this.stateKey=``,this.lastFallbackReason=ix.inactive,null;let{width:r,height:a,samples:o}=n,s=aa(n.options?.format),c=n.options?.msaaSamples??yr.msaaSamples,l=r*a,u=n.visibilityOnly?ii:i,d=n.visibilityOnly?1:4,f=l*(2*(s.bytesPerPixel*d/4+4)+2*s.accumulationBytesPerPixel*d/4);if(!Number.isInteger(r)||r<1||!Number.isInteger(a)||a<1||!Number.isInteger(o)||o<1||r>this.renderer.capabilities.maxTextureSize||a>this.renderer.capabilities.maxTextureSize)return this.fallback(ix.dimensions);if(n.maxRenderTargetPixels!==void 0&&(!(n.maxRenderTargetPixels>0)||l>n.maxRenderTargetPixels)||f+this.presentation.memoryBytes>rx)return this.fallback(ix.budget);if(s.format!==1023)return this.fallback(ix.format);if(c!==0)return this.fallback(ix.msaa);if(!t.supportsOpaqueAccumulation)return this.fallback(ix.receivers);let p=t.accumulationPages.map(e=>({...e,ready:e.ready!==!1&&(n.isPageReady?.(e.id)??!0)}));if(p.length===0||p.length>nx)return this.fallback(ix.pages);this.lastFallbackReason=null;let m=this.renderer,h=m.getRenderTarget(),g=m.getActiveCubeFace(),_=m.getActiveMipmapLevel(),v=m.getClearColor(new la),y=m.getClearAlpha(),b=m.autoClear,x=m.getViewport(new ua),S=m.getScissor(new ua),C=m.getScissorTest();try{m.autoClear=!1;let i=JSON.stringify([r,a,s.type,s.accumulationType,u]);if(this.targetKey!==i){this.releaseTargets();let e={type:s.type,format:u,minFilter:vi,magFilter:vi,depthBuffer:!0,samples:0};this.referenceTarget=new xa(r,a,{...e,depthTexture:new Ce(r,a,Er)}),this.sampleTarget=new xa(r,a,{...e,depthTexture:new Ce(r,a,Er)});let t={type:s.accumulationType,format:u,minFilter:vi,magFilter:vi,depthBuffer:!1};this.readTarget=new xa(r,a,t),this.writeTarget=new xa(r,a,t),this.targetKey=i,this.allocatedBytes=f}let c=JSON.stringify([n.viewKey,n.visibilityOnly?0:n.styleEpoch,o,i]),l=this.stateKey!==c,d=new Set(p.map(({id:e})=>e)),v=[...this.pages.values()].filter(({page:e})=>!d.has(e.id)).map(({page:e})=>e),y=[...l?p:p.filter(e=>{let t=this.pages.get(e.id)?.page;return t?.revision!==e.revision||t?.ready===!1&&e.ready}),...v].flatMap(e=>[e.screenBounds,...this.pages.has(e.id)?[this.pages.get(e.id).page.screenBounds]:[]]),b=l?p:p.filter(e=>y.some(t=>this.overlaps(e.screenBounds,t)));this.blendMaterial.uniforms.uInverseViewProjection.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).invert(),l&&(this.pages.clear(),this.cursor=0);for(let e of v)this.pages.delete(e.id);for(let e of b)this.publishedStateKeys.delete(e.id);b.length>0&&(this.publicationRetryMs=250),this.cursor%=Math.max(1,p.length);for(let e of p){let t=this.pages.get(e.id);t?t.page=e:this.pages.set(e.id,{page:e,samples:0})}if(this.totalSamples=o,b.length>0||v.length>0){this.clearTarget(this.referenceTarget),t.renderSample(e,0,o),this.blend(b,!0,l,b.map(()=>1));for(let e of b)this.pages.get(e.id).samples=1}else{let r=[...this.pages.values()],i=performance.now(),a=n.maxPagesPerFrame??4,s=Number.isFinite(a)?Math.min(nx,Math.max(1,Math.floor(a))):4,c=n.maxFrameCpuMilliseconds??4,l=Number.isFinite(c)?Math.max(0,c):4,u=0;do{let n=[],a=this.cursor;for(let c=0;c<r.length;c+=1){let d=(a+c)%r.length,f=r[d];if(!(f.samples>=o||f.page.ready===!1)){if(n.length===0&&this.clearTarget(this.sampleTarget),!t.renderPageSample(e,f.page.id,f.samples,o))return this.fallback(ix.pages);if(n.push(f),u+=1,this.cursor=(d+1)%r.length,u>=s||performance.now()-i>=l)break}}if(n.length===0)break;this.blend(n.map(({page:e})=>e),!1,!1,n.map(e=>1/(e.samples+1)));for(let e of n)e.samples+=1}while(u<s&&performance.now()-i<l)}this.stateKey=c,m.setRenderTarget(h,g,_),m.setViewport(x),m.setScissor(S),m.setScissorTest(C),this.quad.material=this.compositeMaterial;let w=[...this.pages.values()].every(e=>e.samples>=o);this.compositeMaterial.uniforms.tColor.value=w?this.readTarget.texture:this.referenceTarget.texture,this.compositeMaterial.uniforms.tDepth.value=this.referenceTarget.depthTexture,this.compositeMaterial.uniforms.uOutputDither.value=h===null,n.visibilityOnly||m.render(this.fullscreenScene,this.fullscreenCamera);let T=!1;for(let{page:t,samples:n}of this.pages.values()){if(t.ready===!1||n<o)continue;let r=JSON.stringify([c,t.revision]);if(this.publishedStateKeys.get(t.id)!==r)try{this.presentation.publish(this.readTarget,this.referenceTarget,e,t,o)?this.publishedStateKeys.set(t.id,r):T=!0}catch(e){T=!0,console.error(`[shadow-simulation] retaining previous corridor capture after copy failure`,e)}}for(let e of this.publishedStateKeys.keys())d.has(e)||this.publishedStateKeys.delete(e);let E=[...this.pages.values()].reduce((e,{page:t,samples:n})=>e+(t.ready!==!1&&this.publishedStateKeys.get(t.id)===JSON.stringify([c,t.revision])?o:Math.min(n,o-1)),0),D=T?this.publicationRetryMs:void 0;return this.publicationRetryMs=T?Math.min(4e3,this.publicationRetryMs*2):250,{progress:E/(this.pages.size*o),settled:E===this.pages.size*o,...D===void 0?{}:{retryAfterMs:D},needsRepaint:[...this.pages.values()].some(e=>e.samples<o&&e.page.ready!==!1)}}catch(e){return this.broken=!0,console.error(`[shadow-simulation] corridor accumulation failed; using direct rendering`,e),this.fallback(ix.renderer)}finally{m.autoClear=b,m.setClearColor(v,y),m.setRenderTarget(h,g,_),m.setViewport(x),m.setScissor(S),m.setScissorTest(C)}}overlaps(e,t){return e.x<=t.x+t.z&&e.x+e.z>=t.x&&e.y<=t.y+t.w&&e.y+e.w>=t.y}clearTarget(e){this.renderer.setRenderTarget(e),this.renderer.setClearColor(0,0),this.renderer.clear(!0,!0,!1)}blend(e,t,n,r){let i=this.blendMaterial.uniforms;i.tPrevious.value=this.readTarget.texture,i.tReference.value=this.referenceTarget.texture,i.tReferenceDepth.value=this.referenceTarget.depthTexture,i.tSample.value=this.sampleTarget.texture,i.tSampleDepth.value=this.sampleTarget.depthTexture,i.uBoundsCount.value=e.length,e.forEach(({receiverBounds:e},t)=>i.uBounds.value[t].set(e.min.x,e.min.z,e.max.x,e.max.z)),i.uRefresh.value=t,i.uResetAll.value=n,i.uWeights.value.set(r),this.quad.material=this.blendMaterial,this.renderer.setRenderTarget(this.writeTarget),this.renderer.render(this.fullscreenScene,this.fullscreenCamera);let a=this.readTarget;this.readTarget=this.writeTarget,this.writeTarget=a}releaseTargets(){for(let e of[this.referenceTarget,this.sampleTarget,this.readTarget,this.writeTarget])e?.depthTexture?.dispose(),e?.dispose();this.referenceTarget=null,this.sampleTarget=null,this.readTarget=null,this.writeTarget=null,this.stateKey=``,this.targetKey=``,this.allocatedBytes=0,this.pages.clear()}releaseScratch(e=!1){e?(this.stateKey=``,this.pages.clear()):this.releaseTargets(),this.publishedStateKeys.clear(),this.cursor=0}fallback(e){return this.lastFallbackReason=e,this.releaseTargets(),null}dispose(){this.disposed||(this.disposed=!0,this.releaseTargets(),this.ownsPresentation&&this.presentation.dispose(),this.quad.geometry.dispose(),this.blendMaterial.dispose(),this.compositeMaterial.dispose())}},cx=2e4,lx=0,ux=class{enabled=y(globalThis.location?.hostname);reportId=++lx;nextCorridorId=0;labels=new Map;pending=new Map;timer;context;observe(e,t){if(!this.enabled)return;let n=performance.now();for(let{id:t}of e)this.labels.has(t)||this.labels.set(t,`C${this.reportId}.${++this.nextCorridorId}`);this.context={total:e.length,ready:e.filter(e=>e.ready).length,completed:e.filter(e=>e.published).length,samples:e.reduce((e,t)=>e+t.samples,0),activeId:t.activeId?this.labels.get(t.activeId):null,memoryBytes:t.memoryBytes,fallbackReason:t.fallbackReason,publicationRetries:t.publicationRetries?.map(([e,t])=>({id:this.labels.get(e),attempts:t.attempts,retryInMs:Math.max(0,Math.round(t.retryAt-n))}))};let r=new Set(e.map(({id:e})=>e));for(let e of this.pending.keys())r.has(e)||this.pending.delete(e);for(let e of this.labels.keys())r.has(e)||this.labels.delete(e);for(let t of e){if(t.published){this.pending.delete(t.id);continue}let e=this.pending.get(t.id),r=!e||t.samples>e.progress.samples;this.pending.set(t.id,{progress:t,advancedAt:r?n:e.advancedAt,reported:!r&&e.reported})}this.schedule()}pause(){clearTimeout(this.timer),this.timer=void 0,this.pending.clear()}schedule(){if(this.timer!==void 0)return;let e=1/0;for(let t of this.pending.values())t.reported||(e=Math.min(e,t.advancedAt+cx));Number.isFinite(e)&&(this.timer=setTimeout(()=>{this.timer=void 0;let e=performance.now(),t=[];for(let n of this.pending.values())n.reported||e-n.advancedAt<cx||(n.reported=!0,t.push({...n.progress,id:this.labels.get(n.progress.id),file:n.progress.id.match(/\/([^/"\\]+\.b3dm)/)?.[1],stalledMilliseconds:Math.round(e-n.advancedAt),waitingForReadiness:!n.progress.ready}));t.length>0&&console.warn(`[shadow-simulation] corridors without progress for 20 seconds`,JSON.stringify({corridors:t,scheduler:this.context})),this.schedule()},Math.max(0,e-performance.now())))}},dx=class{renderer;presentation;scratch;captures=[];activeId=null;activeCapture=null;cursor=0;samples=1;disposed=!1;watchdog=new ux;publicationRetries=new Map;restoreOpportunities=new Map;allocationKey=``;allocations=new Map;plans=new Map;constructor(e){this.renderer=e,this.presentation=new tx(e),this.scratch=new sx(e,this.presentation)}get memoryBytes(){return this.scratch.memoryBytes}get fallbackReason(){return this.presentation.supportsCapture?this.scratch.fallbackReason:`receivers`}get capturePages(){return this.captures.map(({page:e})=>e)}get pageProgress(){let e=this.scratch.pageProgress;return this.captures.map(({page:t,plan:n,ready:r})=>{let i=r&&this.presentation.has(t,this.samples),a=e.find(({id:e})=>e===t.id);return{id:t.id,samples:i?this.samples:a?.samples??0,totalSamples:this.samples,ready:r,published:i,limited:n.limited,width:n.width,height:n.height}})}updateCaptures(e,t,n,r=!0){let i=d8(e),a=aa(n.options?.format),o=2*(a.bytesPerPixel/4+4)+2*a.accumulationBytesPerPixel/4+8,s=Math.max(1,Math.floor(Math.min(n.maxRenderTargetPixels??n.width*n.height,rx/2/o))),c=t.accumulationPages.map(t=>{let n=this.plans.get(t.id),r=n?.orientation??i,a={groundTexelTargetMeters:t.groundTexelTargetMeters??1,maximumDimension:this.renderer.capabilities.maxTextureSize,maximumPixels:s},o=JSON.stringify([t.receiverBounds.min,t.receiverBounds.max,r.toArray(),a]),c=n?.inputs===o?n.plan:u8(t.receiverBounds,r,a);return this.plans.set(t.id,{inputs:o,plan:c,orientation:r}),c.camera.layers.mask=e.layers.mask,{page:t,plan:c}}),l=c.find(({page:e})=>this.activeId===e.id&&this.activeCapture?.page.id===e.id&&this.activeCapture.page.contentKey===JSON.stringify([e.contentKey??e.revision,this.activeCapture.plan.key])),u=l?this.activeCapture.plan:null,d=JSON.stringify(c.map(({page:e,plan:t})=>[e.id,t.key,e.screenBounds.z*e.screenBounds.w]));if(d!==this.allocationKey){let e=new Map(l8(c.filter(({page:e})=>e.id!==l?.page.id).map(({page:e,plan:t})=>({id:e.id,plan:t,screenArea:e.screenBounds.z*e.screenBounds.w})),b8-(u?u.width*u.height*8:0)));l&&u&&e.set(l.page.id,u),this.allocationKey=d,this.allocations=e}this.captures=c.map(({page:e,plan:t})=>{let i=this.allocations.get(e.id)??t,a=JSON.stringify([e.contentKey??e.revision,i.key]),o=(!r||e.ready!==!1)&&(n.isPageReady?.(e.id)??!0);return{page:{...e,ready:o,captureKey:JSON.stringify([i.camera.quaternion.toArray(),i.width,i.height]),captureSize:{width:i.width,height:i.height},contentKey:a,revision:a,screenBounds:new ua(0,0,1,1)},plan:i,ready:o}});let f=new Set(this.captures.map(({page:e})=>e.id));for(let e of this.plans.keys())f.has(e)||this.plans.delete(e);for(let[e,t]of this.publicationRetries){let n=this.captures.find(({page:t})=>t.id===e);n&&n.page.contentKey===t.contentKey||this.publicationRetries.delete(e)}this.presentation.beginFrame(this.capturePages);for(let{page:e,plan:t}of this.captures)this.presentation.prepareRestore(e,n.samples,new W().multiplyMatrices(t.camera.projectionMatrix,t.camera.matrixWorldInverse));n.active&&this.reportProgress()}reportProgress(){this.watchdog.enabled&&this.watchdog.observe(this.pageProgress,{activeId:this.activeId,memoryBytes:this.memoryBytes,fallbackReason:this.fallbackReason,publicationRetries:[...this.publicationRetries.entries()]})}yieldForRestore(e,t){if(!this.presentation.isRestorePending(e,t))return!1;let n=JSON.stringify([e.id,t]),r=e.contentKey??e.revision;if(this.restoreOpportunities.get(n)===r)return!1;if(this.restoreOpportunities.set(n,r),this.restoreOpportunities.size>1024){let e=this.restoreOpportunities.keys().next().value;e!==void 0&&this.restoreOpportunities.delete(e)}return!0}render(e,t,n){if(this.disposed)return null;if(!n.active)return this.watchdog.pause(),null;if(this.samples=n.samples,this.updateCaptures(e,t,n),!this.presentation.supportsCapture)return this.scratch.releaseScratch(),this.activeId=null,null;let r=performance.now(),i,a=this.captures.find(({page:e})=>e.id===this.activeId),o=a&&!a.ready&&this.captures.some(({page:e,ready:t})=>t&&e.id!==a?.page.id&&!this.presentation.has(e,n.samples));if((!a||o||this.presentation.has(a.page,n.samples))&&(this.scratch.releaseScratch(!0),this.activeId=null,a=void 0),a){let e=this.publicationRetries.get(a.page.id);e&&e.retryAt>r&&(i=Math.ceil(e.retryAt-r))}if(!a&&this.captures.length>0)for(let e=0;e<this.captures.length;e+=1){let t=(this.cursor+e)%this.captures.length,o=this.captures[t];if(!o.ready||this.presentation.has(o.page,n.samples)||this.yieldForRestore(o.page,n.samples))continue;let s=this.publicationRetries.get(o.page.id);if(s&&s.retryAt>r)i=Math.min(i??1/0,Math.ceil(s.retryAt-r));else{a=o,i=void 0,this.activeId=o.page.id,this.activeCapture=o,this.cursor=(t+1)%this.captures.length;break}}let s=null;if(a?.ready&&i===void 0){this.activeCapture=a;let{page:e,plan:o}=a,c=(n,r,i)=>t.renderPageSample(n,e.id,r,i,e.screenBounds);if((s=this.scratch.render(o.camera,{accumulationPages:[e],supportsOpaqueAccumulation:t.supportsOpaqueAccumulation,renderSample:c,renderPageSample:(e,t,n,r)=>c(e,n,r)},{...n,width:o.width,height:o.height,viewKey:o.key,visibilityOnly:!0,isPageReady:void 0,maxPagesPerFrame:n.maxPagesPerFrame??4}))?.settled)this.publicationRetries.delete(e.id),this.scratch.releaseScratch(!0),this.activeId=null;else if(s?.retryAfterMs!==void 0){let t=(this.publicationRetries.get(e.id)?.attempts??0)+1;i=Math.max(250,s.retryAfterMs);let a=t>=3;a&&(i=Math.max(1e3,i)),this.publicationRetries.set(e.id,{contentKey:e.contentKey,attempts:a?0:t,retryAt:r+i}),a&&(this.scratch.releaseScratch(),this.activeId=null,this.captures.some(({page:t,ready:i})=>i&&t.id!==e.id&&!this.presentation.has(t,n.samples)&&(this.publicationRetries.get(t.id)?.retryAt??0)<=r)&&(i=void 0))}if(!s)return null}!this.activeId&&!this.captures.some(({page:e,ready:t})=>t&&!this.presentation.has(e,n.samples))&&this.scratch.releaseScratch();let c=this.pageProgress;this.reportProgress();let l=c.reduce((e,t)=>e+(t.published?n.samples:Math.min(t.samples,n.samples-1)),0),u=c.length*n.samples;return{progress:u>0?l/u:1,settled:u===l,needsRepaint:c.some(e=>e.ready&&!e.published)&&i===void 0,...i===void 0?{}:{retryAfterMs:i}}}renderHard(e,t,n){if(this.disposed||!n.active||(this.updateCaptures(e,t,{...n,samples:1},n.isPageReady===void 0),!t.supportsOpaqueAccumulation||!this.presentation.supportsCapture||!this.renderer.extensions.has(`EXT_color_buffer_float`)))return{published:0,needsRepaint:!1};let r=new Map(this.captures.map(({page:e})=>[e.id,this.presentation.getCapturedSize(e.id)])),i=this.captures.reduce((e,{page:t,plan:n})=>{let i=r.get(t.id);return e+Math.max(n.width*n.height,i?i.width*i.height:0)*8},0)>b8,a=({page:e,plan:t})=>{let n=r.get(e.id);return n?(n.width*n.height-t.width*t.height)*8:0},o=this.captures.filter(({page:e,plan:t,ready:n})=>{if(!n)return!1;let a=r.get(e.id);return this.presentation.hasAtLeast(e,1)&&(!i||!a||a.width*a.height<=t.width*t.height)?!1:!(a&&a.samples>1&&!i&&(a.width!==t.width||a.height!==t.height)&&this.presentation.canReplay(e))});i&&o.sort((e,t)=>a(t)-a(e));let s=o.find(({page:e})=>!this.yieldForRestore(e,1));if(!s)return{published:0,needsRepaint:o.length>0};let{page:c,plan:l}=s;if(i&&this.presentation.hasAtLeast(c,1)&&a(s)>0){let e=r.get(c.id),t=Math.max(l.width,Math.ceil(e.width/2))*Math.max(l.height,Math.ceil(e.height/2))*8;if(this.memoryBytes+t>rx)return{published:0,needsRepaint:!1,retryAfterMs:1e3};try{let e=this.presentation.downsample(c,l.width,l.height);return{published:+!!e,needsRepaint:e,...e?{}:{retryAfterMs:1e3}}}catch{return{published:0,needsRepaint:!1,retryAfterMs:1e3}}}if(this.memoryBytes+l.width*l.height*16>rx)return{published:0,needsRepaint:!1,retryAfterMs:1e3};let u=this.renderer,d=u.getRenderTarget(),f=u.getActiveCubeFace(),p=u.getActiveMipmapLevel(),m=u.getViewport(new ua),h=u.getScissor(new ua),g=u.getScissorTest(),_=u.autoClear,y=u.getClearColor(new la),b=u.getClearAlpha(),x=new xa(l.width,l.height,{type:v,format:ii,minFilter:vi,magFilter:vi,samples:0,depthTexture:new Ce(l.width,l.height,Er)});try{u.initRenderTarget(x),u.autoClear=!1,u.setRenderTarget(x),u.setViewport(new ua(0,0,l.width,l.height)),u.setScissorTest(!1),u.setClearColor(0,0),u.clear(!0,!0,!1);let e=t.renderPageSample(l.camera,c.id,0,1,c.screenBounds)&&this.presentation.publish(x,x,l.camera,c,1);return{published:+!!e,needsRepaint:e&&o.length>1,...e?{}:{retryAfterMs:1e3}}}catch(e){return console.warn(`[shadow-simulation] retaining completed corridor after hard-stage capture failure`,e),{published:0,needsRepaint:!1,retryAfterMs:1e3}}finally{u.setRenderTarget(d,f,p),u.setViewport(m),u.setScissor(h),u.setScissorTest(g),u.setClearColor(y,b),u.autoClear=_,x.depthTexture?.dispose(),x.dispose()}}pausePending(){this.watchdog.pause()}cancelPending(){this.watchdog.pause(),this.activeId!==null&&this.scratch.releaseScratch(),this.activeId=null,this.publicationRetries.clear(),this.restoreOpportunities.clear()}dispose(){this.disposed||(this.disposed=!0,this.watchdog.pause(),this.scratch.dispose(),this.presentation.dispose(),this.captures=[],this.plans.clear(),this.allocations=new Map,this.publicationRetries.clear(),this.restoreOpportunities.clear())}},fx=750,px=5e3,mx=new Set,hx=e=>{let t=w({assetUrl:e,production:!0}),n=null,r=!1,i=!1,a=0,o=null,s=()=>{if(n&&=(n.onmessage=null,n.onerror=null,n.onmessageerror=null,n.terminate(),null),o){let e=o;o=null,clearTimeout(e.timer),e.finish(null)}},c=()=>{i=!0,s()},l=(e,a=[])=>{if(!t||r||i||o||typeof Worker>`u`)return Promise.resolve(null);try{return n||(n=new Worker(new URL(`https://carma-dev-deployments.github.io/rainhazardmap-wuppertal/assets/shadow-corridor-cache.worker-Dzd9zOsN.js`,``+import.meta.url),{type:`module`}),n.onerror=c,n.onmessageerror=c,n.onmessage=e=>{if(!o||e.data?.id!==o.id)return;let t=o;o=null,clearTimeout(t.timer),t.finish(e.data)}),new Promise(t=>{let r=setTimeout(c,e.operation===p8.read?fx:px);o={id:e.id,timer:r,finish:t};try{n.postMessage(e,a)}catch{c()}})}catch{return c(),Promise.resolve(null)}},u={cancelPending:s,get enabled(){return!(!t||r||i||typeof Worker>`u`)},get busy(){return o!==null},async read(e){let n=m8(e);if(!n)return null;let i=(await l({id:++a,producerAssetUrl:t??``,identity:e,operation:p8.read}))?.record;return!r&&i?.schema===f8.schema&&m8(i.identity)===n&&_8(i)?i:null},async write(e,n,i){if(!m8(e)||!_8(n))return!1;let o=[n.visibility,n.depth];if(o.some(e=>!(e.buffer instanceof ArrayBuffer)||e.byteOffset!==0||e.byteLength!==e.buffer.byteLength))return!1;let s=await l({id:++a,producerAssetUrl:t??``,identity:e,operation:p8.write,capture:n,costs:i},[...new Set(o.map(e=>e.buffer))]);return!r&&s?.written===!0},async writePacked(e,n,i){if(!m8(e)||!v8(n)||!(n.rgba.buffer instanceof ArrayBuffer)||n.rgba.byteOffset!==0||n.rgba.byteLength!==n.rgba.buffer.byteLength)return!1;let o=await l({id:++a,producerAssetUrl:t??``,identity:e,operation:p8.writePacked,capture:n,costs:i},[n.rgba.buffer]);return!r&&o?.written===!0},dispose(){r=!0,s(),mx.delete(u)}};return mx.add(u),u},gx=class{scene;renderer;host;pages;viewKey=``;idleStats=null;accumulation;persistentCache=hx(import.meta.url);accumulationSettled=!1;viewport=new wn(1,1);lastFrame=null;frameCache;presentedPageIds=new Set;casterRevisionsDirty=!0;casterRevisionCursor=0;hardRetryTimer=null;constructor(e,t,n){this.scene=e,this.renderer=t,this.host=n,this.frameCache=new pf(t),this.pages=new i8(e,t,n.maximumMapSize**2*8*2,n.maximumMapSize,n.frame),this.accumulation=new dx(t),n.worldBasis&&n.corridorRevision&&n.dateTimeKey&&this.accumulation.presentation.setPersistence({cache:this.persistentCache,identity:(e,t)=>{let r=this.pages.getPageGeometry(e.id),i=n.dateTimeKey?.();if(!r||!i||!e.captureKey)return null;let a=t===1?n.receiverStageError?.(e.receiverBounds):void 0,o=n.corridorRevision?.(r.casterBounds,a,e.receiverBounds);return o?{source:`shared-scene-corridor-v2`,dateTime:i,corridor:e.id,resolution:JSON.stringify([r.width,r.height,e.captureKey]),geometryFingerprint:o,samples:t}:null},worldBasis:n.worldBasis,runIdleRender:n.runIdleRender,requestRepaint:n.requestRepaint})}update(e,t,n,r,i=t.renderCamera){this.viewport.copy(t.viewport);let a=JSON.stringify([e.map(({id:e,bounds:t,receiverObjectId:n})=>[e,t.min,t.max,n]),i.projectionMatrix.elements,i.matrixWorldInverse.elements,t.viewport,n,r]);a!==this.viewKey&&(this.pages.setView(e,i,t.viewport,r,n,this.host.receiverBiasLimit),this.viewKey=a,this.casterRevisionsDirty=!0,this.casterRevisionCursor=0)}updatePresentation(e,t=e.renderCamera){this.viewport.copy(e.viewport),this.pages.updatePresentation(t)}invalidateContent(e){e?.length!==0&&(this.casterRevisionsDirty=!0,this.casterRevisionCursor=0,this.frameCache.invalidate(),e?e.length>0&&this.pages.invalidateCasters(e):this.pages.clearCache())}async prewarm({cells:e,frame:t,lighting:n,targetPixels:r,samples:i,prepare:a,signal:o,yieldToInput:s=o8,planningCamera:c}){if(o.aborted)return null;this.idleStats=null,this.pages.setPrewarmView(e,c??t.renderCamera,t.viewport,r,n,i);try{return this.idleStats=await a8({pages:this.pages.prewarmPages,signal:o,prepare:a,yieldToInput:s,render:(e,n,r)=>{if(n?.parent)throw Error(`Idle caster lease must own an unmounted group`);let a=this.host.light.visible;this.host.light.visible=!1,n&&this.scene.add(n);try{let n=null,a=()=>{n=this.pages.prewarmNext(t.renderCamera,e,{signal:r})};return this.host.runIdleRender?this.host.runIdleRender(a):a(),n??{pageId:e,rendered:0,cachedSamples:0,totalSamples:i,complete:!1,budgetLimited:!1,aborted:!0}}finally{n&&this.scene.remove(n),this.host.light.visible=a}}}),this.idleStats}finally{this.pages.clearPrewarmView()}}renderProgressive(e,t){if(this.lastFrame=t,!t.active)return this.pausePending(),null;if(this.pages.accumulationPages.length===0)return this.accumulationSettled=!1,null;let n=this.renderWithHost(e,()=>{let n=this.captureHard(e);if(this.casterRevisionsDirty&&this.host.corridorRevision)return null;let r=this.accumulation.presentation.capture(this.scene,()=>this.accumulation.render(e,this.pages,{...t,visibilityOnly:!0,maxPagesPerFrame:Math.min(t.samples,64),maxFrameCpuMilliseconds:t.maxFrameCpuMilliseconds??2,isPageReady:e=>this.isPageReady(e,!1)}));return r&&this.renderContent(e,null,t.samples),r&&{...r,settled:r.settled&&!n.needsRepaint,needsRepaint:r.needsRepaint||n.needsRepaint}});if(!n)return this.accumulationSettled=!1,null;let r=`retryAfterMs`in n?n.retryAfterMs:void 0;r!==void 0&&this.hardRetryTimer===null&&(this.hardRetryTimer=globalThis.setTimeout(()=>{this.hardRetryTimer=null,this.host.requestRepaint?.()},Math.max(1,r)));let i=n.settled&&!this.accumulationSettled;return this.accumulationSettled=n.settled,{...n,settled:i}}render(e,t,n,r=!0){return this.pages.accumulationPages.length!==0&&(this.renderWithHost(e,()=>{r&&this.captureHard(e),this.renderContent(e,t,n,!r)}),!0)}cancelPending(e=!1){this.accumulation.cancelPending(),e&&this.accumulation.presentation.beginSolarTransition(),this.pausePending()}pausePending(){this.accumulation.pausePending(),this.hardRetryTimer!==null&&(globalThis.clearTimeout(this.hardRetryTimer),this.hardRetryTimer=null),this.accumulationSettled=!1}isPageReady(e,t){let n=this.pages.getPageGeometry(e);return n?!this.host.isCorridorReady||this.host.isCorridorReady(n.casterBounds,t?this.host.receiverStageError?.(n.receiverBounds):void 0,n.receiverBounds):!1}captureHard(e){if(this.casterRevisionsDirty&&this.host.corridorRevision){let e=this.pages.accumulationPages,t=performance.now(),n=0;for(;this.casterRevisionCursor<e.length;){if(n>=4||n>0&&performance.now()-t>=4)return this.host.requestRepaint?.(),{published:0,needsRepaint:!0};let r=e[this.casterRevisionCursor++];n+=1;let i=this.pages.getPageGeometry(r.id);if(!i)continue;let a=this.host.corridorRevision(i.casterBounds,this.host.receiverStageError?.(i.receiverBounds),i.receiverBounds);this.pages.setCasterRevision(r.id,a)&&this.frameCache.invalidate()}this.casterRevisionsDirty=!1,this.casterRevisionCursor=0}let t=this.accumulation.presentation.capture(this.scene,()=>this.accumulation.renderHard(e,this.pages,{...this.lastFrame,width:this.viewport.x,height:this.viewport.y,viewKey:this.viewKey,styleEpoch:this.lastFrame?.styleEpoch??0,samples:1,active:!0,isPageReady:e=>this.isPageReady(e,!0)}));return t.needsRepaint&&this.host.requestRepaint?.(),t.retryAfterMs!==void 0&&this.hardRetryTimer===null&&(this.hardRetryTimer=globalThis.setTimeout(()=>{this.hardRetryTimer=null,this.host.requestRepaint?.()},t.retryAfterMs)),t}renderContent(e,t,n,r=!1){let i=this.accumulation.capturePages;this.accumulation.presentation.beginFrame(i);let a=i.map(e=>{let t=this.accumulation.presentation.canPresent(e);return{page:e,replay:t,ready:t||(!this.host.corridorRevision||!this.casterRevisionsDirty)&&this.isPageReady(e.id,!0)}}),o=!1,s=()=>{this.presentedPageIds.clear();let i=this.host.light.visible,s=t===null&&a.some(({replay:e})=>e);this.host.light.visible=!0;try{let i=new Set;t===null?i=this.accumulation.presentation.renderNative(this.scene,a.filter(e=>e.replay).map(e=>e.page),()=>this.renderer.render(this.scene,e)):this.renderer.render(this.scene,e);for(let{page:c,replay:l,ready:u}of a){if(!u)continue;if(i.has(c.id)||t===null&&!l||r&&!l){this.presentedPageIds.add(c.id);continue}let a=r||s&&l;this.host.light.visible=a,this.accumulation.presentation.render(this.scene,c,n,()=>a?this.pages.renderPageColor(e,c.id):this.pages.renderPageSample(e,c.id,t??0,t===null?1:n))?this.presentedPageIds.add(c.id):o=!0}}finally{this.host.light.visible=i}};if(this.lastFrame?.active&&t===null&&this.accumulation.presentation.supportsCapture){let t=JSON.stringify([this.viewKey,e.projectionMatrix.elements,e.matrixWorldInverse.elements,e.layers.mask,this.lastFrame.styleEpoch,this.lastFrame.presentationRevision??``,this.host.visualEpoch?.()??0,this.accumulation.presentation.revision,a.map(({page:e,replay:t,ready:n})=>[e.id,e.contentKey??e.revision,t,n])]);this.frameCache.render(t,this.lastFrame.width,this.lastFrame.height,s),o&&this.frameCache.invalidate()}else this.frameCache.invalidate(),s();let c=a.filter(({page:e,replay:r})=>this.presentedPageIds.has(e.id)&&(this.accumulation.presentation.hasAtLeast(e,1)||!r&&(t===null||n===1))).map(({page:e})=>e);c.length>0&&this.host.onPresentedPages?.(c,i)}renderWithHost(e,t){let{renderer:n,host:r}=this,i=r.light.visible,a=r.sky.visible,o=r.overlay.visible,s=n.autoClear;r.light.visible=!1,n.autoClear=!1;try{a&&this.renderHostObject(r.sky,e),r.sky.visible=!1,r.overlay.visible=!1;let n=t();return n!==null&&o&&(r.overlay.visible=!0,this.renderHostObject(r.overlay,e)),n}finally{n.autoClear=s,r.light.visible=i,r.sky.visible=a,r.overlay.visible=o}}renderHostObject(e,t){let n=this.scene.children.filter(t=>t!==e&&t.visible);for(let e of n)e.visible=!1;try{this.renderer.render(this.scene,t)}finally{for(let e of n)e.visible=!0}}get pageLevels(){return this.pages.pageLevels}get stats(){return{...this.pages.stats,framePresentation:this.frameCache.stats,corridorAccumulation:{retained:this.accumulation.presentation.stats,pageSamples:this.accumulation.pageProgress,memoryBytes:this.accumulation.memoryBytes,fallbackReason:this.accumulation.fallbackReason},...this.idleStats?{idlePrewarm:this.idleStats}:{},...this.host.auditCorridors?{corridorAudit:this.host.auditCorridors(this.pages.accumulationPages.flatMap(e=>{let t=this.pages.getPageGeometry(e.id);return t?[{id:e.id,casterBounds:t.casterBounds,receiverBounds:t.receiverBounds}]:[]}))}:{}}}dispose(){this.hardRetryTimer!==null&&globalThis.clearTimeout(this.hardRetryTimer),this.hardRetryTimer=null,this.accumulation.dispose(),this.frameCache.dispose(),this.persistentCache.dispose(),this.pages.dispose()}};function _x(){let e=new WeakSet;return t=>{let n=!1;for(let r of t)if(r.providesTerrain&&r.hasRenderableContent&&(n=!0,e.has(r)||r.hasRenderableContent()))return e.add(r),!1;return n}}var vx=(e,t,n)=>JSON.stringify([e.min.toArray(),e.max.toArray(),t,n?.min.toArray(),n?.max.toArray()]),yx=(e,t)=>{let n=new Map(e.map(e=>[e.id,e])),r=[],i=e=>r.push(new yn(new G(...e.minimum),new G(...e.maximum)));for(let e of t){let t=n.get(e.id);t&&e.minimum.every((e,n)=>e===t.minimum[n])&&e.maximum.every((e,n)=>e===t.maximum[n])||(t&&i(t),i(e)),n.delete(e.id)}for(let e of n.values())i(e);return r},bx=(e,t,n)=>{let r=new Set(n.map(({id:e})=>e));return e.filter(e=>{if(e.loadReason===oe.SHADOW)return!1;let n=t.filter(({bounds:t})=>e.minimum[0]<t.max.x&&e.maximum[0]>t.min.x&&e.minimum[2]<t.max.z&&e.maximum[2]>t.min.z);return n.length>0&&n.every(({id:e})=>r.has(e))}).map(({id:e})=>e)},xx=(e,t,n)=>{if(![e,t,n].every(Number.isFinite)||n<=0)throw RangeError(`Invalid shared-scene Mercator basis`);return new W().set(n,0,0,e,0,0,n,t,0,n,0,0,0,0,0,1)},Sx=(e,t,n)=>bt(t.reduce((t,n)=>{if(n.loadReason===oe.SHADOW)return t;let[r,,i]=n.minimum,[a,,o]=n.maximum;return r<e.max.x&&a>e.min.x&&i<e.max.z&&o>e.min.z&&Number.isFinite(n.errorPixels)?Math.max(t,n.errorPixels):t},n),n),Cx=({stageErrorPixels:e,targetErrorPixels:t,groundTexelTargetMeters:n,finalBiasMeters:r,maximumCoarseBiasMeters:i,metersPerPixel:a=0})=>{let o=Math.max(r,Math.min(i,Math.max(0,a)*.1)),s=Math.max(1,Math.min(i/r,e/Math.max(t,.25)));return Math.max(o,Math.min(i,r*s,Math.max(r,n*2)))},wx=({id:e,casterBounds:t,sunElevationDegrees:n,regions:r,volumes:i})=>{let a=new Set(r.flatMap(e=>e.selectedTileIds)),o=new Map(i.map(e=>[e.id,e])),s=[],c=[],l=0;for(let e of a){let n=o.get(e);n?(n.loadReason===oe.SHADOW&&(l+=1),t.intersectsBox(new yn(new G(...n.minimum),new G(...n.maximum)))||c.push(e)):s.push(e)}return{id:e,ready:r.length>0&&r.every(e=>e.ready),selectedTiles:a.size,offscreenTiles:l,reviewCount:n>=10&&a.size>10,nearHorizon:n<10,exactPrismTested:r.length>0&&r.every(e=>e.receiverPrismTested),visitedNodes:r.reduce((e,t)=>e+t.visitedNodes,0),broadPhaseNodes:r.reduce((e,t)=>e+t.broadPhaseNodes,0),rejectedPrismNodes:r.reduce((e,t)=>e+t.rejectedPrismNodes,0),missingPublishedVolumes:s,outsideEnvelope:c,selectedTileIds:[...a].sort()}},Tx=1024,Ex=2048,e5=4096,t5=1e6,n5=2e6,r5=(e,t=hn())=>{let n=Math.max(256,Math.floor(e)),r=ra(t);return r===_t.PHONE?{maxShadowMapSize:Math.min(n,Tx),maxAccumulationPixels:t5}:r===_t.TABLET?{maxShadowMapSize:Math.min(n,Ex),maxAccumulationPixels:n5}:{maxShadowMapSize:Math.min(n,e5),maxAccumulationPixels:1/0}},i5=(e,t)=>{if(e===1/0)return e;let n=aa(t.format),r=t.msaaSamples??yr.msaaSamples,i=2*(n.bytesPerPixel+4)*(1+Math.max(0,r))+3*n.accumulationBytesPerPixel;return Math.min(e,Math.floor(268435456/i))},a5=(e,t=64,n=3686400,r=1)=>Math.floor(Math.max(256**2,Math.min(e**2,gi[t].depthSize**2*(Number.isFinite(n)&&n>0?n/3686400:1)*r**2))),o5=new WeakMap,s5=e=>{let t=o5.get(e);if(t)return t;let n=e.getContext(),r=n.getInternalformatParameter(n.RENDERBUFFER,n.DEPTH_COMPONENT24,n.SAMPLES),i=e=>[0,...Array.from(n.getInternalformatParameter(n.RENDERBUFFER,e,n.SAMPLES)).filter(e=>r.includes(e))],a={maxTextureSize:e.capabilities.maxTextureSize,maxRenderbufferSize:n.getParameter(n.MAX_RENDERBUFFER_SIZE),hdrSamples:i(n.RGBA16F),sdrSamples:i(n.RGBA8)};return o5.set(e,a),a},c5=(e,t)=>{if(e.shadowBufferFormat===xr.HDR_32)return 0;let n=e.shadowMsaaSamples===`max`?1/0:e.shadowMsaaSamples;return Math.max(0,...t.filter(e=>Number.isFinite(e)&&e<=n))},l5=new WeakMap,u5=e=>{let t=l5.get(e);return t||(t={snapshot:null,listeners:new Set,demandListeners:new Set},l5.set(e,t)),t},d5=e=>l5.get(e)?.snapshot??null,f5=(e,t)=>{let n=u5(e),r=n.listeners.size===0;if(n.listeners.add(t),r)for(let e of n.demandListeners)e(!0);return()=>{if(!(!n.listeners.delete(t)||n.listeners.size>0)){n.snapshot=null;for(let e of n.demandListeners)e(!1);n.demandListeners.size===0&&l5.delete(e)}}},p5=(e,t)=>{let n=u5(e);return n.demandListeners.add(t),n.listeners.size>0&&t(!0),()=>{n.demandListeners.delete(t),n.listeners.size===0&&n.demandListeners.size===0&&l5.delete(e)}},m5=e=>(l5.get(e)?.listeners.size??0)>0,h5=(e,t)=>{let n=l5.get(e);if(n?.listeners.size){n.snapshot=t;for(let e of n.listeners)e()}},g5=e=>{let t=l5.get(e);if(t){t.snapshot=null;for(let e of t.listeners)e();t.listeners.size===0&&t.demandListeners.size===0&&l5.delete(e)}},_5,v5=e=>{_5=e},y5=(...e)=>{let[t]=e,n,r=!1,i=!1,a=null,o=()=>{if(!i&&m5(t))return!n&&_5&&(n=_5(...e)),!n&&!r&&(r=!0,we(()=>import(`./shadow-projection-debug-publisher-B3jtmuZZ.js`).then(r=>{!i&&m5(t)&&(n=r.createShadowProjectionDebugPublisher(...e),n.setSnapshot(a),n.publish())}),[]).catch(e=>{i||console.error(`Unable to load shadow diagnostics`,e)}).finally(()=>{r=!1})),n};return{publish:()=>o()?.publish(),setSnapshot(e){a=e,o()?.setSnapshot(e)},markStale:()=>o()?.markStale(),reset(){a=null,n?.reset()},dispose(){i=!0,a=null,n?.dispose()}}},b5=.01,x5=500,S5=1500,C5=(e=64)=>({lastFrameMs:null,sampleDurationMs:0,sampleCount:0,recoveryDurationMs:0,updateIntervalMs:gi[e].targetFps?1e3/gi[e].targetFps:0,targetFrameMs:gi[e].targetFps?1e3/gi[e].targetFps:0,depthScale:1,trial:null,adaptationBlocked:!1}),w5=(e,t,n,{enabled:r=!0,allowCadenceReduction:i=!0}={})=>{if(e.targetFrameMs===0)return e;if(!r)return e.lastFrameMs===null&&e.updateIntervalMs===e.targetFrameMs&&e.depthScale===1&&!e.adaptationBlocked?e:{...e,lastFrameMs:null,sampleDurationMs:0,sampleCount:0,recoveryDurationMs:0,updateIntervalMs:e.targetFrameMs,depthScale:1,trial:null,adaptationBlocked:!1};if(!n||!Number.isFinite(t))return e.lastFrameMs===null?e:{...e,lastFrameMs:null,sampleDurationMs:0,sampleCount:0,recoveryDurationMs:0,depthScale:1,trial:null,adaptationBlocked:!1};let a=e.lastFrameMs===null?0:t-e.lastFrameMs;if(a<=0)return{...e,lastFrameMs:t};let o=e.sampleDurationMs+a,s=e.sampleCount+1;if(o<x5)return{...e,lastFrameMs:t,sampleDurationMs:o,sampleCount:s};let c=o/s,l=e.targetFrameMs;if(e.trial&&c>=e.trial.baselineFrameMs*.95||e.adaptationBlocked)return{...e,lastFrameMs:t,sampleDurationMs:0,sampleCount:0,trial:null,adaptationBlocked:!0,updateIntervalMs:e.trial?.updateIntervalMs??e.updateIntervalMs,depthScale:e.trial?.depthScale??e.depthScale};let u=c<l/1.2?e.recoveryDurationMs+o:0,d=i?c>l+b5?Math.min(l*4,e.updateIntervalMs+l):u>=S5?Math.max(l,e.updateIntervalMs-l):e.updateIntervalMs:l,f=c>l+b5&&(!i||e.updateIntervalMs>=l*4)?Math.max(.5,e.depthScale-.25):u>=S5?Math.min(1,e.depthScale+.25):e.depthScale;return{...e,lastFrameMs:t,sampleDurationMs:0,sampleCount:0,recoveryDurationMs:u>=S5?0:u,updateIntervalMs:d,depthScale:f,trial:d>e.updateIntervalMs||f<e.depthScale?{baselineFrameMs:c,updateIntervalMs:e.updateIntervalMs,depthScale:e.depthScale}:null,adaptationBlocked:!1}},T5=4e3,E5=(e,t,n)=>{e.updateMatrixWorld(!0),n?.updateMatrixWorld(!0);let r=n?new ue().setFromProjectionMatrix(new W().multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),n.coordinateSystem,n.reversedDepth):null,i=t,a=t,o=new yn;return e.traverseVisible(e=>{let t=e;if(!t.userData[ei.OVERLAY]&&(t.isMesh||t.isInstancedMesh)&&t.geometry?.getAttribute(`position`)?.count){for(let e=t;e;e=e.parent)if(e.userData.renderAsOverlay===!0)return;t.geometry.boundingBox||t.geometry.computeBoundingBox(),t.geometry.boundingBox&&(o.copy(t.geometry.boundingBox).applyMatrix4(t.matrixWorld),!r||r.intersectsBox(o))&&(i=Math.min(i,o.min.y),a=Math.max(a,o.max.y))}}),[i,a]},e7=(e,t,n,r)=>{let i=t.filter(e=>e.providesTerrain&&!e.renderAsOverlay).flatMap(e=>{let t=e.getViewElevationRange?.(n);return t?[t]:[]});if(i.length>0)return[Math.min(...i.map(e=>e[0])),Math.max(...i.map(e=>e[1]))];let[a,o]=E5(e,r,n);for(let e of t){if(e.renderAsOverlay)continue;let t=e.getViewElevationRange?.(n);t&&(a=Math.min(a,t[0]),o=Math.max(o,t[1]))}return[a,o]},t7=[[-1,-1],[-1,1],[1,-1],[1,1]],n7=[[0,1],[1,3],[3,2],[2,0],[4,5],[5,7],[7,6],[6,4],[0,4],[1,5],[2,6],[3,7]],r7=(e,t,n,r)=>{e.updateMatrixWorld(!0);let i=Math.min(t,n),a=Math.max(t,n),o=[-1,1].flatMap(t=>t7.map(([n,r])=>new G(n,r,t).unproject(e))),s=o.filter(e=>e.y>=i&&e.y<=a).map(e=>e.clone());for(let[e,t]of n7){let n=o[e],r=o[t],c=r.y-n.y;if(!(Math.abs(c)<=2**-52))for(let e of[i,a]){let t=(e-n.y)/c;t<0||t>1||s.push(n.clone().lerp(r,t))}}for(let e of s){let t=e.clone().sub(r),n=Math.hypot(t.x,t.z);if(n<=T5)continue;let i=T5/n;t.x*=i,t.z*=i,e.copy(r).add(t)}return s},i7=`
float carmaReceiverPlaneTap(sampler2DShadow map, vec2 uv, vec3 receiver, vec2 gradient) {
  // Clamp the reference plane AND the depth fetch to the same texel centre.
  // CLAMP_TO_EDGE alone only clamps the fetch, creating false self-shadows for
  // sloped receivers whose bilinear footprint crosses the texture boundary.
  vec2 halfTexel = vec2(0.5) / vec2(textureSize(map, 0));
  uv = clamp(uv, halfTexel, vec2(1.0) - halfTexel);
  return texture(map, vec3(uv, receiver.z + dot(gradient, uv - receiver.xy)));
}
float getShadow(sampler2DShadow map, vec2 size, float intensity, float bias, float radius, vec4 coord) {
  if (!carmaReceiverPlaneShadow) return carmaOriginalGetShadow(map, size, intensity, bias, radius, coord);
  vec3 receiver = coord.xyz / coord.w;
  vec3 dx = dFdx(receiver);
  vec3 dy = dFdy(receiver);
  float determinant = dx.x * dy.y - dx.y * dy.x;
  float scale = max(length(dx.xy) * length(dy.xy), 1e-20);
  vec2 gradient = abs(determinant) > scale * 1e-5
    ? vec2(dy.y * dx.z - dx.y * dy.z, dx.x * dy.z - dy.x * dx.z) / determinant
    : vec2(0.0);
  receiver.z += bias;
  if (any(lessThan(receiver.xy, vec2(0.0))) || any(greaterThan(receiver.xy, vec2(1.0))) || receiver.z > 1.0) return 1.0;
  vec2 pixel = receiver.xy * size - 0.5;
  vec2 fraction = fract(pixel);
  vec2 uv = (floor(pixel) + 0.5) / size;
  vec2 stepUV = 1.0 / size;
  float a = carmaReceiverPlaneTap(map, uv, receiver, gradient);
  float b = carmaReceiverPlaneTap(map, uv + vec2(stepUV.x, 0.0), receiver, gradient);
  float c = carmaReceiverPlaneTap(map, uv + vec2(0.0, stepUV.y), receiver, gradient);
  float d = carmaReceiverPlaneTap(map, uv + stepUV, receiver, gradient);
  return mix(1.0, mix(mix(a, b, fraction.x), mix(c, d, fraction.x), fraction.y), intensity);
}
`,a7=`float getShadow( sampler2DShadow shadowMap,`,o7=`#elif defined( SHADOWMAP_TYPE_VSM )`,s7=()=>{let e=li.shadowmap_pars_fragment;if(!e.includes(a7)||!e.includes(o7))throw Error(`Three PCF shader changed; validate receiver-plane shadow integration`);return`uniform bool carmaReceiverPlaneShadow;
${e.replace(a7,`float carmaOriginalGetShadow( sampler2DShadow shadowMap,`).replace(o7,`${i7}
${o7}`)}`},c7=new WeakMap,l7=(e,t)=>{let n=c7.get(e);if(n)return t!==void 0&&n.value!==t&&(n.value=t,e.needsUpdate=!0),n;let r={value:t??!1},i=e.onBeforeCompile,a=e.customProgramCacheKey(),o=s7();return e.onBeforeCompile=function(e,t){i.call(this,e,t),e.uniforms.carmaReceiverPlaneShadow=r,e.fragmentShader=e.fragmentShader.replace(`#include <shadowmap_pars_fragment>`,o)},e.customProgramCacheKey=()=>`${a}|carma-receiver-plane-pcf-v3|${r.value?`mesh`:`stock`}`,e.needsUpdate=!0,c7.set(e,r),r},u7=(e,t=!1)=>{for(let t=e;t;t=t.parent)if(t.userData.renderAsOverlay===!0){e.castShadow=!1,e.receiveShadow=!1;return}if(e.userData[ei.OVERLAY])return;e.castShadow=e.userData.disableShadowCasting!==!0;let n=Array.isArray(e.material)?e.material:[e.material];e.receiveShadow=n.some(e=>e.visible&&e.colorWrite);for(let r of n)e.userData.isShadowTerrainSurface?l7(r,!0):(r.shadowSide??=2,l7(r,t))},d7=(e,t=!1)=>{e.traverseVisible(e=>{let n=e;(n.isMesh||n.isInstancedMesh)&&u7(n,t)})},f7=e=>e.visible&&e.opacity>0,p7=(e,t)=>{let n=e;for(;n&&n!==t;){if(!n.visible)return!1;n=n.parent}return(Array.isArray(e.material)?e.material:[e.material]).some(f7)},m7=e=>{e.traverse(e=>{let t=e;if(!t.isMesh&&!t.isInstancedMesh)return;let n=Array.isArray(t.material)?t.material:[t.material];for(let e of n)e.dispose()})},h7=(e,t)=>{let n=t.uniformColor!==null&&ya(t.uniformColorMix??1,0,1)>=1;e.traverse(e=>{let r=e;if(!r.userData.isBuilding)return;let i=Array.isArray(r.material)?r.material:[r.material];for(let e of i){t.fullOpacity&&(e.opacity=1,e.transparent=!1,e.depthWrite=!0);let r=e;n&&t.uniformColor&&r.color&&(r.color.set(t.uniformColor),r.vertexColors=!1),e.needsUpdate=!0}})},g7=(e,t,n)=>{let r=t._originMerc?.toLngLat();if(!r)return null;let i=new s;i.name=`shadow-simulation-copy-${t.id}`;let a=new Map,o=n,c=!1,l=()=>{for(let[e,t]of a)e.visible=t;a.clear()},u=()=>{if(c)return;l(),m7(i),i.clear(),t.scene.updateMatrixWorld(!0);let e=[];t.scene.traverse(n=>{let r=n;(r.isMesh||r.isInstancedMesh)&&r.geometry?.getAttribute(`position`)?.count&&p7(r,t.scene)&&e.push(r)});for(let t of e){let e=t.userData,n;t.userData={};try{n=t.clone(!1)}finally{t.userData=e}n.userData={...e},n.name=`${t.name||`mesh`}-shadow-simulation-copy`,n.visible=!0,n.matrixAutoUpdate=!1,n.matrix.copy(t.matrixWorld),n.matrixWorldNeedsUpdate=!0,n.material=Array.isArray(t.material)?t.material.map(e=>e.clone()):t.material.clone(),u7(n),a.set(t,t.visible),t.visible=!1,i.add(n)}i.visible=i.children.length>0,h7(i,o)},d={id:`shadow-simulation-generic-${t.id}`,originLngLat:[r.lng,r.lat],root:i,update:()=>void 0,dispose:()=>{c||(c=!0,l(),m7(i),i.clear())}};return u(),i.visible?(e.addRuntime(d),{runtime:d,sync:u,updateBuildingAppearance(e){o=e,u()}}):(d.dispose(),null)},_7=2500,v7=.5,y7=`shadow-simulation-sky-light`,b7=e=>{let t=new yn().setFromObject(e.scene);t.isEmpty()?e.center.set(0,0,0):t.getCenter(e.center)},x7=(e,t,n,r)=>{let i=new Tb(t),a=i.lights[0].target,o=new s;o.visible=!1,o.userData[ei.OVERLAY]=!0;let c=new ce(void 0,0);c.name=y7;let l=lb(r);l.mesh.userData[ei.OVERLAY]=!0;let u=new Map;e.traverse(e=>{let t=e;t.isAmbientLight&&u.set(t,t.intensity)});let d={scene:e,frame:t,controller:i,skyLight:c,atmosphericSky:l,ambientLightIntensities:u,lightTarget:a,sunVector:null,sunVectorRoot:o,center:new G,shadowCameraOffsetMeters:Math.max(_7,n*1.5),shadowAreaMeters:n,sunVectorLengthMeters:n*v7,sunVectorVisible:!1,shadowQuality:64,shadowIntensity:1,directionToSun:new G(0,1,0),sunColor:new la(0xfff2d8),sunIntensity:2,receiverWorldPoints:[],minimumElevationMeters:0,maximumElevationMeters:0,dirty:!0};return d7(e),b7(d),e.add(c),e.add(l.mesh),d},S7=(e,t)=>{e.scene.traverse(t=>{let n=t;n.isAmbientLight&&!e.ambientLightIntensities.has(n)&&e.ambientLightIntensities.set(n,n.intensity)});let n=t.skyIrradianceCoefficients;if(n?.length===e.skyLight.sh.coefficients.length){n.forEach((t,n)=>{e.skyLight.sh.coefficients[n].copy(t)}),e.skyLight.intensity=2;for(let t of e.ambientLightIntensities.keys())t.intensity=0}else{e.skyLight.sh.zero(),e.skyLight.intensity=0;for(let[t,n]of e.ambientLightIntensities)t.intensity=n}},C7=(e,t,n=0xfff2d8,r,i=!0)=>{let a=t.clone().normalize();e.directionToSun.copy(a),e.sunColor.set(n);for(let t of e.controller.lights)t.color.copy(e.sunColor);e.sunVector?.update(e.center,a,e.sunVectorLengthMeters),e.sunVectorRoot.visible=e.sunVectorVisible&&!!e.sunVector,e.sunIntensity=r??2;for(let t of e.controller.lights)t.intensity=e.sunIntensity;e.lightTarget.updateMatrixWorld(!0);for(let t of e.controller.lights)t.updateMatrixWorld(!0);i&&(e.controller.invalidate(),e.dirty=!0)},w7=e=>{for(let[t,n]of e.ambientLightIntensities)t.intensity=n;e.scene.remove(e.skyLight),e.scene.remove(e.atmosphericSky.mesh),e.sunVectorRoot.removeFromParent(),e.sunVector?.dispose(),e.atmosphericSky.dispose(),e.controller.dispose()},T7={[ht.STANDARD]:0,[ht.HIGH]:1,[ht.MAX]:1,[ht.ULTRA]:1,[ht.EXTREME]:1},E7=128,e9={[ht.STANDARD]:0,[ht.HIGH]:0,[ht.MAX]:1,[ht.ULTRA]:2,[ht.EXTREME]:3},t9=(e,t,n,r)=>{let i=e?.tileManager;if(!e||!i||!Number.isFinite(i.deltaZoom)||!Number.isFinite(i.tileSize)||!i.tileManager)return()=>void 0;let a={deltaZoom:i.deltaZoom,terrainTileSize:i.tileSize,sourceTileSize:i.tileManager.tileSize,meshSize:e.meshSize,calculateTileZoom:i.tileManager._source?.calculateTileZoom},o=1-T7[n],s=t*2**o;i.deltaZoom=o,i.tileSize=s,i.tileManager.tileSize=s,e.meshSize=E7;let c=e9[n];if(c>0&&i.tileManager._source){a.calculateTileZoom||r?.();let e=i.tileManager._source.calculateTileZoom;e&&(i.tileManager._source.calculateTileZoom=(...t)=>e(...t)+c)}return e._meshCache={},i.freeRtt?.(),()=>{i.deltaZoom=a.deltaZoom,i.tileSize=a.terrainTileSize,i.tileManager.tileSize=a.sourceTileSize,e.meshSize=a.meshSize,i.tileManager._source&&(i.tileManager._source.calculateTileZoom=a.calculateTileZoom),e._meshCache={},i.freeRtt?.()}},n9=`carma-shadow-map-style-base`,r9={OPAQUE:`opaque`,LABELS:`labels`},i9=(e,t=d,n=()=>!0,r=()=>r9.OPAQUE,i=ht.MAX,a=()=>!0)=>{let o=t.id,s=e;if(typeof s.getTerrain!=`function`||typeof s.getSource!=`function`||typeof s.setTerrain!=`function`)return Object.assign(()=>void 0,{refresh:()=>void 0});let c=s.getTerrain(),l=new Map,u=!1,f=!1,m=!1,h=null,g=!1,_,v=null,y=()=>void 0,b=null,x=()=>{h&&(g?delete h.getMeshFrameDelta:h.getMeshFrameDelta=_,h=null,_=void 0,g=!1)},S=()=>{let e=s.terrain;e&&e!==h&&(x(),typeof e.getMeshFrameDelta==`function`&&(g=!Object.prototype.hasOwnProperty.call(e,`getMeshFrameDelta`),_=e.getMeshFrameDelta,e.getMeshFrameDelta=()=>0,h=e))},C=()=>{let n=s.terrain;n&&n!==v&&(y(),v=n,y=t9(n,t.tileSize,i,()=>{e.setSourceTileLodParams?.(9.314,3,t.id)}),e.triggerRepaint?.())},w=e=>`${e.type}:${String(e.source)}:${String(e[`source-layer`])}`,T=()=>{let t=e.getStyle().layers??[];for(let n of t){if(!vn(n))continue;let t=w(n),r=l.get(n.id),i=e.getLayoutProperty(n.id,`visibility`);!r||r.signature!==t?(r={signature:t,value:i},l.set(n.id,r)):i!==`none`&&(r.value=i),i!==`none`&&e.setLayoutProperty(n.id,`visibility`,`none`)}n()&&(e.getLayer(n9)||(e.addLayer({id:n9,type:`background`,paint:{"background-color":un.baseColor,"background-opacity":un.opacity}},t[0]?.id),m=!0))},E=t=>{for(let[n,r]of t)try{let t=e.getStyle().layers?.find(({id:e})=>e===n);t&&w(t)===r.signature&&e.getLayoutProperty(n,`visibility`)===`none`&&e.setLayoutProperty(n,`visibility`,r.value===void 0?null:r.value)}catch{}t.clear()},D=()=>{if(m){m=!1;try{e.getLayer(n9)&&e.removeLayer(n9)}catch{}}},O=()=>{if(!(u||f)){f=!0;try{if(ta(e)){x(),y(),y=()=>void 0,v=null,D(),E(l),s.getTerrain()&&s.setTerrain(null),b=null;return}if(!s.getSource(o)&&e.isStyleLoaded()&&e.addSource(o,{type:`raster-dem`,tiles:[st(t)],tileSize:t.tileSize,minzoom:t.minzoom,maxzoom:t.maxzoom,encoding:t.encoding,bounds:[...t.bounds],...t.attribution?{attribution:t.attribution}:{}}),a()&&(r()===r9.LABELS?(D(),E(l)):T()),s.getSource(o)){let e=s.getTerrain();(e?.source!==o||(e.exaggeration??1)!==1)&&s.setTerrain({source:o,exaggeration:1}),C(),S()}b=null}catch(e){let t=e instanceof Error?e.message:String(e);t!==b&&(b=t,console.error(`[shadow-simulation] MapLibre terrain setup failed`,e))}finally{f=!1}}},k=()=>{f||O()};e.on(p.STYLE_DATA,O),e.on(p.TERRAIN,k);let A=ta(e),j=xi(e,()=>{let t=ta(e);t!==A&&(A=t,O())});return O(),Object.assign(()=>{if(!u){u=!0,j(),e.off(p.STYLE_DATA,O),e.off(p.TERRAIN,k),x(),y(),v=null,D(),E(l);try{!ta(e)&&c&&s.getSource(c.source)!==void 0?s.setTerrain(c):s.getTerrain()&&s.setTerrain(null)}catch{}}},{refresh:()=>{!u&&!f&&O()}})},a9=1e3,o9=(e,t,n,r)=>{let i=-1/0,a=null,o=null,s=r=>{a=null,i=performance.now();let o=`#${r.color.getHexString()}`;if(n()||t(o),!e.isStyleLoaded())return;let s=[1.5,r.azimuthDegrees,90-r.elevationDegrees],c=ya(r.relativeIntensity,0,1),l=e.getLight(),u=l.position;l.anchor===`map`&&Array.isArray(u)&&u.length===s.length&&u.every((e,t)=>e===s[t])&&l.color===o&&l.intensity===c||e.setLight({anchor:`map`,position:s,color:o,intensity:c})},c=()=>{o!==null&&(globalThis.clearTimeout(o),o=null);let e=a;e&&s(e)};return{apply:e=>{if(a=e,!n()&&!r()){c();return}let t=performance.now()-i;t>=a9?c():o===null&&(o=globalThis.setTimeout(()=>{o=null;let e=a;e&&s(e)},a9-t))},flush(e){e&&(a=e),c()},dispose(){o!==null&&(globalThis.clearTimeout(o),o=null)}}},s9=new W,c9=(e,t)=>{let n=()=>t()?.localFrame?.currentToReference??e?.currentToReference??s9,r=new gt,i=new Cn;return{frameFromScene:n,getFrameCamera:e=>{let t=e.renderCamera,{localFrame:n}=e;if(!n||n.currentToReference.equals(s9))return t;let a=t instanceof gt?r.copy(t,!1):i.copy(t,!1);return a.matrixAutoUpdate=!1,a.matrixWorldAutoUpdate=!1,a.matrixWorld.multiplyMatrices(n.currentToReference,t.matrixWorld),a.matrixWorld.decompose(a.position,a.quaternion,a.scale),a.matrix.copy(a.matrixWorld),a.matrixWorldInverse.multiplyMatrices(t.matrixWorldInverse,n.referenceToCurrent),a},toFrameVolumes:(e,t)=>{if(e?.mountsOnLocalFrame||t.length===0)return t;let r=n();if(r.equals(s9))return t;let i=new yn;return t.map(e=>(i.min.set(...e.minimum),i.max.set(...e.maximum),i.applyMatrix4(r),{...e,minimum:[i.min.x,i.min.y,i.min.z],maximum:[i.max.x,i.max.y,i.max.z]}))}}},l9=900,u9=.01,d9=.25,f9=1e3,p9=10,m9=`shadow-simulation-raster-dem`,h9=200,g9=100,_9=1e3,v9=(e,t={})=>{let{shadowAreaMeters:n,terrain:i,mapLibreTerrain:a,terrainQuality:o=ht.MAX}=t,c=ai(),l=i,u=n??l9,f=e.getLight(),m=!0,h=!!i&&!tr(e).some(e=>e.providesTerrain===!0),g=()=>{let t=tr(e).filter(e=>e.providesTerrain===!0);return t.length>0&&t.every(e=>e.mapStyleProjectionBlend===an.OVERLAY)?r9.LABELS:r9.OPAQUE},_=i9(e,a??d,()=>m,g,c?ht.STANDARD:o,()=>!h),v=()=>{P.setMeshLabelStyle(g()===r9.LABELS)},y=null,b={fullOpacity:!0,uniformColor:null,uniformColorMix:0,textureSaturation:1,textureBrightness:1,textureColorCorrection:!0},x=1,S=null,C=()=>S??tr(e).find(e=>e.providesTerrain===!0)?.getErrorTarget?.()??6,w=c?ft:void 0,T=new WeakMap,E=null,D={useTransmittanceLut:!0,useIrradianceLut:!0},O=!1,k=!1,A=!1,j=null,M=new la(l?.material?.color??`#d3d3d3`),N=()=>{m?(j?.(),j=null,P.layer.setMapStyleProjectionVisible?.(!0)):(P.layer.setMapStyleProjectionVisible?.(!1),j??=wr(e))},P=wi(e,{mapStylePresentation:!h}),F=(e,t)=>({observer:{longitude:e[0],latitude:e[1],altitudeMeters:0},scenePosition:P.layer.projectLngLatToScene?.([e[0],e[1]],g9)??new G(0,g9,0),sceneFromLocal:t}),I=null,L=P.layer.getLocalFrame?.()??null,ee=L?.revision??0,R=L?F(L.lngLat,L.sceneFromLocalRotation):F([e.getCenter().lng,e.getCenter().lat]),{frameFromScene:te,getFrameCamera:ne,toFrameVolumes:re}=c9(L,()=>I),ie=new eb,ae=()=>void 0,se=e=>ae(e),z=null,ce=0,B=t=>{if(!l)return null;let n=e.getCenter(),{errorTargetPixels:i,motionErrorTargetPixels:a,shadowLevelOffset:o,minimumLevel:s,maximumLevel:u,maxSelectionTiles:d,requestConcurrency:f,minimumWorkerConcurrency:p,maxCacheBytes:m,maxCachedMeshes:h,maxCachedMeshBytes:g,persistBaseTiles:_,baseRasterEdgePixels:v,baseCoverageMemoryShare:y,meshSegments:b,maximumMeshSegments:x,noDataHeightMeters:S,heightRangeMeters:C,geometryProjection:w,heightOffsetMeters:T,heightOffsetRangeMeters:E,material:D,...O}=r(l,c);return pr(`${m9}-${++ce}`,O,t??[n.lng,n.lat],{errorTargetPixels:i??2,motionErrorTargetPixels:a,shadowLevelOffset:o,minimumLevel:s,maximumLevel:u,maxSelectionTiles:d,requestConcurrency:f,minimumWorkerConcurrency:p,maxCacheBytes:m,maxCachedMeshes:h,maxCachedMeshBytes:g,persistBaseTiles:_,baseRasterEdgePixels:v,baseCoverageMemoryShare:y,meshSegments:b??O.tileSize,maximumMeshSegments:x,noDataHeightMeters:S,heightRangeMeters:C,geometryProjection:w??`ecef`,heightOffsetMeters:T,heightOffsetRangeMeters:E,material:D,receivesMapStyleTexture:!0,onContentChanged:e=>se(e),onError:e=>{let t=e instanceof Error?e.message:String(e);t!==z&&(z=t,console.error(`[shadow-simulation] Raster DEM terrain runtime failed`,e))}})},V=()=>tr(e).some(e=>e.providesTerrain===!0),le=()=>tr(e).every(e=>!e.providesTerrain||(e.hasRenderableContent?e.hasRenderableContent()||e.isBaseViewReady?.()===!0:e.isMainViewReady?.()??!0)),de=tr(e).filter(e=>e.providesTerrain),H=V()?null:B(),me=H===null;H?(P.layer.setRuntimePresentationHeld?.(H.id,!0),P.layer.addRuntime(H)):h&&(h=!1,P.setMapStylePresentation(!0),_.refresh());let he=P.layer.getLocalFrameGroup?.()??P.layer.getScene(),U=x7(P.layer.getScene(),he,u,M);U.atmosphericSky.setHeld(h);let ge=new G,_e=0,ve=0,ye=s8({getRequest:()=>{if(O||!l||!H||!me||ri(e)||A||k||sn!==0||!I||!H.getIdlePrefetchAvailability?.()?.ready)return null;let t=H;return{key:JSON.stringify([ce,_e,ve,I.renderCamera.projectionMatrix.elements,I.renderCamera.matrixWorldInverse.elements,I.viewport.x,I.viewport.y]),run:async e=>{if(await t.prefetchIdleTerrain(e),e.aborted||!Tt||!gn||!Sn()||!vn||!I||!P.layer.runIdleRender||nt.size>0||rt().some(e=>e!==t&&e!==nr)||xn.some(({id:e})=>!/^\d+:[-\d]+:[-\d]+$/.test(e)))return;let n=t.getIdleShadowRegions?.()??[];n.length!==0&&t.prepareIdleShadowRegion&&(await vn.prewarm({cells:eh(xn),frame:I,planningCamera:ne(I),lighting:{directionToSun:U.directionToSun,color:U.sunColor,intensity:U.sunIntensity,shadowIntensity:U.shadowIntensity},targetPixels:gi[U.shadowQuality].shadowTexelErrorPixels,samples:rr(),signal:e,prepare:async(e,r)=>{let i=th(e.receiverBounds,n);return i===null?{covered:!1,group:null,isCurrent:()=>!1,dispose:()=>void 0}:t.prepareIdleShadowRegion({receiverBounds:e.receiverBounds,casterBounds:e.casterBounds,terrainLevel:i},r)}}),e.aborted||wn.publish())}}}}),be=null,xe=``,Se=(e,t,n)=>{let r=`${e}:${t}`;r!==xe&&(xe=r,console.error(`[SHADOW] Atmospheric update rejected; retaining last valid frame (${e}: ${t})`,{phase:e,reason:t,...n}))},Ce=()=>{xe=``},Ee=()=>{ye.cancel(),_e+=1,ve+=1},et=o9(e,e=>P.setLocationLabelColor(e),()=>k,()=>A),tt=t=>{let n={longitude:R.observer.longitude,latitude:R.observer.latitude,altitudeMeters:g9},r=h6(t.instant,n,R),i;if(r)return Se(`sunlight input`,r,{observer:n,skyReference:R}),E;ie.ensure(()=>{if(O||!y)return;Ee();let t=tt(y);t&&et.apply(t),e.triggerRepaint()},D),ie.ensureSky(()=>{!O&&y&&(Ee(),tt(y),e.triggerRepaint())});try{i=ie.evaluate(t.instant,n,D,R)}catch(e){return Se(`sunlight generation`,`generator threw`,{observer:n,error:e}),E}let a=_6(i);return a?(Se(`sunlight output`,a,{observer:n,sample:i}),E):(Ce(),E=i,U.atmosphericSky.update(i.skyFrame,ie.skyTextures),S7(U,i),C7(U,i.directionToSun.clone().transformDirection(te()),i.radiance,2),i)};ae=e=>{O||(ye.cancel(),vn?.invalidateContent(e),U.controller.invalidate(),U.dirty=!0)};let nt=new Map,rt=()=>{let t=tr(e);return H&&!t.includes(H)?[H,...t]:t},it=null,at=null,ot=null,st=null,ct=[],lt=()=>rt().flatMap(e=>re(e,e.getActiveTileVolumes?.()??[])),ut=()=>it??lt(),dt=(e,t=u9*4)=>{if(!V())return;let n=ut(),r=C(),i=e?Sx(e,n,r):Math.max(r,...n.filter(({loadReason:e})=>e!==oe.SHADOW).map(({errorPixels:e})=>e).filter(e=>Number.isFinite(e))),a=1/0;for(let t of n){if(t.loadReason===oe.SHADOW||e&&(t.minimum[0]>=e.max.x||t.maximum[0]<=e.min.x||t.minimum[2]>=e.max.z||t.maximum[2]<=e.min.z))continue;let n=t.geometricError,r=t.errorPixels;n!==void 0&&r!==void 0&&Number.isFinite(n)&&Number.isFinite(r)&&n>0&&r>0&&(a=Math.min(a,n/r))}return Cx({stageErrorPixels:i,targetErrorPixels:r,groundTexelTargetMeters:t,finalBiasMeters:u9,maximumCoarseBiasMeters:d9,metersPerPixel:Number.isFinite(a)?a:0})},pt=e=>{let t=it,n=at,r=ot,i=st;if(it=t??lt(),at=n??new Map,ot=r??new Map,st=i??new Map,!t){let e=yx(ct,it);e.length>0&&(vn?.invalidateContent(e),un.length=0),ct=it}try{return e()}finally{it=t,at=n,ot=r,st=i}},mt=null,gt=null,_t=-1/0,vt=!1,yt=new WeakMap,bt=t=>{if(!t)return`none`;let n=e.getCenter(),r=e.getCanvas();return[Math.round(n.lng*1e7),Math.round(n.lat*1e7),Math.round((e.getZoom?.()??0)*1e4),Math.round((e.getBearing?.()??0)*1e3),Math.round((e.getPitch?.()??0)*1e3),`${r.clientWidth||r.width}x${r.clientHeight||r.height}`,y?.azimuthDegrees??`no-sun`,y?.elevationDegrees??`no-sun`,U.shadowQuality].join(`;`)},xt=t=>{if(k){let e=performance.now();if(e-_t<_9){vt=!0;return}_t=e}gt=t,vt=!1;let n=bt(t),r=I?ne(I):null,i=t&&r?new ue().setFromProjectionMatrix(new W().multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),r.coordinateSystem,r.reversedDepth):null,a=new yn,o=i?re(H,H?.getActiveTileVolumes?.()??[]).filter(e=>(a.min.fromArray(e.minimum),a.max.fromArray(e.maximum),i.intersectsBox(a))):void 0,s=[...tr(e),...H?[H]:[]];for(let e of new Set(s))e.setShadowStagePresentationGate?.(!1),e.providesTerrain?yt.get(e)!==n&&(yt.set(e,n),e.setShadowView?.(t)):(e===H?e.setErrorTarget?.(l?.errorTargetPixels??2):e.setErrorTargetOverride?.(S),e.setShadowView?.(t?{...t,terrainReceivers:o}:null))},wt=t=>{mt=t;for(let n of new Set([...tr(e),...H?[H]:[]]))n.setLiveShadowView?.(t);A||xt(t)},Tt=!c;c&&(U.shadowQuality=bn.FPS_120);let en={},tn=Ct(pe(en,c),U.shadowQuality),nn=null,rn=()=>({format:tn.shadowBufferFormat,msaaSamples:tn.shadowBufferLayout===sa.TILED?0:c5(tn,(tn.shadowBufferFormat===xr.SDR_8?nn?.sdrSamples:nn?.hdrSamples)??[0,2,4])}),on=rn(),sn=0,cn=!1,ln=!1,un=[],dn=!0,fn=[],pn=``,mn=C5(U.shadowQuality),hn=1/0,gn=!0,_n=r5(4096);U.controller.setMaxShadowMapSize(_n.maxShadowMapSize);let vn=null,K=null,xn=[],Sn=()=>tn.shadowBufferLayout===sa.TILED,Cn=()=>{vn?.dispose(),vn=null,K=null,xn=[]},wn=y5(e,()=>({bufferLayout:tn.shadowBufferLayout,sunDiscSamples:tn.shadowSunDiscSamples,tiledStats:Sn()?vn?.stats??null:null}));U.controller.setSoftSun(Tt);let Tn=(e,t)=>Math.round(e/t)*t,En=t=>{let n=e.getCenter();return[Tn(n.lng,1e-7),Tn(n.lat,1e-7),Tn(e.getZoom?.()??0,1e-4),Tn(e.getBearing?.()??0,.001),Tn(e.getPitch?.()??0,.001),`${t.viewport.x}x${t.viewport.y}`,t.cssViewport?.toArray().join(`x`)].join(`;`)},er=(t=!0,r=!0,i)=>{let a=e.getCenter(),o=H?.getElevation(a.lng,a.lat)??0,s=P.layer.projectLngLatToScene?.([a.lng,a.lat],o);if(!s){y&&tt(y),r&&e.triggerRepaint();return}U.center.copy(s).applyMatrix4(te()),be??=E5(U.scene,s.y);let[c,l]=be;if(i){let e=r7(ne(i),c,l,U.center);if(e.length>0){let t=new yn().setFromPoints(e).getSize(new G),r=Math.max(...e.map(e=>e.distanceTo(U.center)));U.sunVectorLengthMeters=Math.min(t.x,t.z)*v7,U.shadowAreaMeters=Math.max(n??0,p9,r*2),fn=e}}else dn=!0;if(U.shadowCameraOffsetMeters=Math.max(_7,U.shadowAreaMeters*1.5),U.receiverWorldPoints=fn,U.minimumElevationMeters=c,U.maximumElevationMeters=l,U.dirty=!0,y&&(t||!E))tt(y);else{U.lightTarget.position.copy(U.center);for(let e of U.controller.lights)e.target.position.copy(U.center),e.target.updateMatrixWorld(!0);U.sunVector?.root.position.copy(U.center),U.sunVector?.root.updateMatrixWorld(!0)}r&&e.triggerRepaint()},nr={id:`shadow-simulation-controller`,originLngLat:[e.getCenter().lng,e.getCenter().lat],root:new s,updatePriority:h9,update(t){I=t;let{localFrame:n}=t;n&&n.revision!==ee&&(ee=n.revision,R=F(n.lngLat,n.sceneFromLocalRotation),E&&(E=T6(E,R),U.atmosphericSky.update(E.skyFrame,ie.skyTextures)));let r=P.layer.getRenderer?.();r&&!nn&&(nn=s5(r),on=rn(),_n=r5(Math.min(nn.maxTextureSize,nn.maxRenderbufferSize)),U.controller.setMaxShadowMapSize(_n.maxShadowMapSize)),hn=i5(_n.maxAccumulationPixels,on),gn=t.viewport.x*t.viewport.y<=hn,mn=w5(mn,performance.now(),A,{enabled:tn.shadowAdaptiveQuality,allowCadenceReduction:!Sn()});let i=Math.max(0,t.lodCamera.position.y-t.lookTarget.y),a=g9+i,o=R.scenePosition.y+i;![...t.lodCamera.matrixWorld.elements,...t.lodCamera.projectionMatrix.elements].every(Number.isFinite)||!Number.isFinite(a)||!Number.isFinite(o)?Se(`render camera`,`local Three.js camera matrix or altitude is invalid`,{altitudeMeters:a,cameraHeightAboveTargetMeters:i,matrixWorld:t.lodCamera.matrixWorld.elements,projectionMatrix:t.lodCamera.projectionMatrix.elements}):(U.atmosphericSky.updateViewCamera(t.lodCamera),U.atmosphericSky.updateObserverScenePosition(ge.set(R.scenePosition.x,o,R.scenePosition.z)));let s=En(t);if((dn||s!==pn)&&(performance.now(),pn=s,be=A?be??[U.minimumElevationMeters,U.maximumElevationMeters]:e7(U.scene,tr(e),t.renderCamera,U.center.y),er(!1,!1,t),dn=!1),!U.dirty)return;U.sunVectorVisible&&U.sunVector&&U.sunVector.root.cone.position.y!==U.sunVectorLengthMeters&&C7(U,U.directionToSun,U.sunColor,U.sunIntensity),_e+=1;let c=ut(),l=c.flatMap(({minimum:e,maximum:n})=>fm(ne(t),new yn(new G(...e),new G(...n))));if(U.receiverWorldPoints=l.length>0?l:fn,U.receiverWorldPoints.length===0||!y){wt(null),wn.setSnapshot(null),g5(e);return}if(Sn()){xn=Em(c.filter(({loadReason:e})=>e!==oe.SHADOW).map(({id:e,minimum:t,maximum:n,receiverObjectId:r})=>({id:e,receiverObjectId:r,bounds:new yn(new G(...t),new G(...n))})));let e=vm(xn,ne(t));e.length>0&&(U.receiverWorldPoints=[...e])}let u=a5(_n.maxShadowMapSize,U.shadowQuality,t.viewport.x*t.viewport.y,A&&V()?mn.depthScale:1),d=t.cssViewport??t.viewport,f=a5(_n.maxShadowMapSize,U.shadowQuality,d.x*d.y,A?mn.depthScale:1),p=U.controller.update({maxReceiverBiasMeters:dt(),receiverTexelMeters:V()?void 0:mi(e.getZoom(),fe(H?.originLngLat?.[1]??e.getCenter().lat),{tileSize:512})*gi[U.shadowQuality].shadowTexelErrorPixels,mountedShadowCamera:!V(),rasterKey:V()?void 0:String(e.getZoom()),receiverWorldPoints:U.receiverWorldPoints,receiverAnchorWorldPosition:V()?U.center:new G,minimumElevationMeters:U.minimumElevationMeters,maximumElevationMeters:U.maximumElevationMeters,directionToSun:U.directionToSun,color:U.sunColor,intensity:U.sunIntensity,shadowIntensity:U.shadowIntensity,quality:U.shadowQuality,mapTexelBudget:u,casterMapTexelBudget:f,groundTexelFit:V()?tn.shadowGroundTexelFit:!1,stabilizeMapSize:A});if(U.dirty=!1,!p){wt(null),wn.setSnapshot(null),g5(e);return}let m=p.camera,h=U.controller.lights[0].shadow.camera,g=E?.skyFrame.directionToSunECEF;wt({camera:h,directionToSunECEF:g?[g.x,g.y,g.z]:void 0,casterAngularRadiusRadians:Tt?Te:0,shadowMapSize:{width:(m.rightMeters-m.leftMeters)/p.casterMetersPerTexel[0],height:(m.topMeters-m.bottomMeters)/p.casterMetersPerTexel[1]}});let _=m5(e);if(m&&_){t.lodCamera.updateMatrixWorld(!0),t.lodCamera.updateProjectionMatrix();let e=rt().flatMap(e=>(e.getActiveTileVolumes?.()??[]).map(({id:e,loadReason:t,minimum:n,maximum:r})=>({id:e,loadReason:t,minimum:n,maximum:r})));wn.setSnapshot({bufferLayout:tn.shadowBufferLayout,sunDiscSamples:tn.shadowSunDiscSamples,tiledStats:null,cameraRangeMeters:h.position.distanceTo(U.controller.lights[0].target.position),leftMeters:m.leftMeters,rightMeters:m.rightMeters,bottomMeters:m.bottomMeters,topMeters:m.topMeters,nearMeters:m.nearMeters,farMeters:m.farMeters,projectionMatrixElements:m.projectionMatrixElements,shadowMapWidth:m.shadowMapWidth,shadowMapHeight:m.shadowMapHeight,minimumElevationMeters:U.minimumElevationMeters,maximumElevationMeters:U.maximumElevationMeters,sceneAnchorPositionElements:U.center.toArray(),mainCamera:{viewMatrixElements:[...t.lodCamera.matrixWorldInverse.elements],projectionMatrixElements:[...t.lodCamera.projectionMatrix.elements],nearMeters:t.lodCamera.near,farMeters:t.lodCamera.far,viewportWidth:t.viewport.x,viewportHeight:t.viewport.y},tileVolumes:e,shadow:p,atmosphericSunlight:E?{azimuthDegrees:E.azimuthDegrees,elevationDegrees:E.elevationDegrees,relativeIntensity:E.relativeIntensity,color:`#${E.color.getHexString()}`,transmittanceReady:E.atmosphericTransmittanceReady,irradianceReady:E.atmosphericIrradianceReady}:null}),wn.publish()}},dispose:()=>void 0};P.layer.addRuntime(nr);let rr=()=>tn.shadowSunDiscSamples,ir=()=>{if(!Sn()||!I||U.directionToSun.y<=0)return null;let t=P.layer.getRenderer?.();if(!t)return null;let n=!1;if(!vn||K!==t){let r=xn;Cn(),xn=r,K=t,vn=new gx(U.scene,t,{light:U.controller.lights[0],sky:U.atmosphericSky.mesh,overlay:U.sunVectorRoot,frame:U.frame,maximumMapSize:_n.maxShadowMapSize,isCorridorReady:(t,n,r)=>{let i=vx(t,n,r),a=at?.get(i);if(a!==void 0)return a;let o=rt().every(i=>i.isShadowRegionReady?.(t,n,r)??(i.getRequestDemand?i.getRequestDemand()===0:!i.providesTerrain||!ri(e)));return at?.set(i,o),o},receiverStageError:e=>{let t=vx(e),n=st?.get(t);if(n!==void 0)return n;let r=Sx(e,ut(),V()?C():l?.errorTargetPixels??2);return st?.set(t,r),r},receiverBiasLimit:(e,t)=>dt(e,t)??u9,onPresentedPages:(e,t)=>{let n=bx(ut(),t.map(({id:e,receiverBounds:t})=>({id:e,bounds:t})),e.map(({id:e,receiverBounds:t})=>({id:e,bounds:t})));if(n.length!==0)for(let e of rt())e.acknowledgeShadowStage?.(n)},corridorRevision:(e,t,n)=>{let r=vx(e,t,n),i=ot?.get(r);if(i!==void 0)return i;let a=[];for(let i of rt()){if(i===nr)continue;let o=i.getShadowRegionRevision?.(e,t,n);if(!o)return ot?.set(r,null),null;a.push(JSON.stringify([i.id,o]))}let o=a.length?JSON.stringify(a.sort()):null;return ot?.set(r,o),o},dateTimeKey:()=>y?.instant.toISOString()??null,worldBasis:()=>{let e=P.layer.projectSceneToLngLat([0,0,0]);if(!e)throw Error(`Shared scene origin is not initialized`);let t=mf.MercatorCoordinate.fromLngLat(e,0);return xx(t.x,t.y,t.meterInMercatorCoordinateUnits())},requestRepaint:()=>e.triggerRepaint(),visualEpoch:()=>ve,auditCorridors:e=>{let t=ut(),n=rt();return e.map(({id:e,casterBounds:r,receiverBounds:i})=>wx({id:e,casterBounds:r,sunElevationDegrees:y?.elevationDegrees??0,volumes:t,regions:n.flatMap(e=>{let t=e.getShadowRegionDiagnostics?.(r,void 0,i);return t?[t]:[]})}))},runIdleRender:e=>P.layer.runIdleRender?.(e)??!1}),n=!0}return!A||n?vn.update(xn,I,{maxReceiverBiasMeters:V()?u9:void 0,directionToSun:U.directionToSun,color:U.sunColor,intensity:U.sunIntensity,shadowIntensity:U.shadowIntensity},gi[U.shadowQuality].shadowTexelErrorPixels,ne(I)):vn.updatePresentation(I,ne(I)),vn},or=_x(),sr=()=>Sn()&&or(rt()),cr={onSettled:ye.onSettled,onPresented:()=>{let t=performance.now();for(let n of tr(e))n.onShadowPresented?.(t)},get options(){return on},get maxRenderTargetPixels(){return hn},get rounds(){return rr()},epoch:()=>_e,visualEpoch:()=>ve,pending:()=>gn&&Tt&&!k&&(!me||sr()||!Sn()&&!le()||!Sn()&&ri(e)||A||!Sn()&&sn!==0),active:()=>gn&&Tt&&me&&!sr()&&(Sn()||le())&&(Sn()||!ri(e))&&!A&&!k&&(Sn()||sn===0)&&y!==null&&mt!==null&&U.receiverWorldPoints.length>0,retainSettledFrame:()=>!k&&gn&&Tt&&y!==null&&mt!==null&&U.receiverWorldPoints.length>0,prepareRound:e=>{Sn()||U.controller.applySunDiscSample(e,rr())},finishRound:()=>U.controller.restoreSunDiscCenter(),get renderProgressive(){if(Sn())return(e,t)=>!Tt||k||!gn?null:pt(()=>{if(sr())return null;let n=ir();if(!n)return null;let r=n.renderProgressive(e,{...t,samples:rr(),maxRenderTargetPixels:hn,options:on});return wn.publish(),r})},renderScene:(e,t)=>!Tt||k||!Sn()?!1:pt(()=>{if(sr())return!1;let n=ir();if(!n)return!1;let r=n.render(e,t,rr(),!A);return wn.publish(),r})};P.layer.setAccumulationController?.(cr);let lr=()=>{be=null,dn=!0,er()};se=e=>{ae(e),lr()};let ur=()=>{ye.cancel(),vn?.pausePending(),mn=w5(mn,performance.now(),!1),A=!0,dn=!0},dr=()=>{ye.cancel(),dn=!0},fr=()=>{A=!1,mn=w5(mn,performance.now(),!1),cn?(cn=!1,Sr()):lr(),E&&et.flush(E),gt!==mt&&xt(mt)},mr=()=>{dr(),e.triggerRepaint()};e.on(p.MOVE_START,ur),e.on(p.MOVE,dr),e.on(p.MOVE_END,fr),e.on(p.RESIZE,mr);let hr=()=>{if(!O&&h){h=!1,H&&P.layer.setRuntimePresentationHeld?.(H.id,!1),U.atmosphericSky.setHeld(!1),P.setMapStylePresentation(!0),_.refresh();for(let t of tr(e))t.setShadowSimulationStyle?.(b);Ee(),U.controller.invalidate(),U.dirty=!0,e.triggerRepaint()}},gr=t=>{t.ready.then(n=>{O||H!==t||(hr(),n&&(me=!0,lr(),e.triggerRepaint()))})},_r=()=>{let t=tr(e).filter(e=>e.providesTerrain);if(t.length!==de.length||t.some(e=>!de.includes(e))){de=t,Cn(),P.layer.setAccumulationController?.(null),P.layer.setAccumulationController?.(cr);for(let e of U.controller.lights)e.shadow.map&&(Eb(e.shadow.map),e.shadow.map=null);Ee()}let n=V();if(!l)return;if(n){ye.cancel(),me=!0;let e=H;H=null,e&&P.layer.hasRuntime(e.id)&&P.layer.removeRuntime(e.id),be=null,dn=!0,hr();return}if(H)return;let r=B();r&&(ye.cancel(),me=!1,H=r,r.setMaterialColor(`#${M.getHexString()}`),r.setShadowView(gt),h=!0,U.atmosphericSky.setHeld(!0),P.layer.setRuntimePresentationHeld?.(r.id,!0),P.layer.addRuntime(r),gr(r),be=null,dn=!0)};H&&gr(H),er();let vr=()=>{if(O)return;let t=new Set(Et(e));for(let[e,n]of nt)t.has(e)||(P.layer.removeRuntime(n.runtime.id),nt.delete(e));for(let e of t){let t=nt.get(e);if(t){t.sync();continue}if(!e.scene)continue;let n=g7(P.layer,e,b);n&&nt.set(e,n)}d7(P.layer.getScene(),V()),lr(),e.triggerRepaint()},yr=ci(e,vr);vr(),v();let br=new WeakSet,Sr=()=>{if(!O){sn&&=(window.clearTimeout(sn),0),ln?vn?.invalidateContent():un.length>0&&vn?.invalidateContent(un),ln=!1,un.length=0,ye.cancel(),_r(),_.refresh(),v();for(let t of tr(e))t.providesTerrain&&(t.setErrorTargetOverride?.(S),T.has(t)&&T.get(t)===w||(t.setCacheBudget?.(w),T.set(t,w))),h||t.setShadowSimulationStyle?.(b),br.has(t)||(d7(t.root,V()),br.add(t));xt(gt),nt.size>0&&d7(P.layer.getScene(),V()),U.controller.invalidate(),U.dirty=!0,dn=!0,be=null,e.triggerRepaint()}},Cr=St(e,t=>{if(O)return;let n=t?.bounds;if(t===void 0){let t=tr(e).filter(e=>e.providesTerrain);(t.length!==de.length||t.some(e=>!de.includes(e)))&&(_r(),_.refresh(),v())}for(let e of t?.roots??[])d7(e,V());n?.length===0?e.triggerRepaint():(n===void 0?ln=!0:n.length>0&&un.push(...n.map(e=>e.clone())),ye.cancel(),n===void 0&&rt().some(e=>e!==nr&&!e.getActiveTileVolumes)&&(ln=!0),A?(cn=!0,e.triggerRepaint()):(e.triggerRepaint(),sn||=window.setTimeout(()=>{sn=0,Sr()},f9)))}),Tr=ar(e,()=>{ri(e)&&ye.cancel(),O||e.triggerRepaint()});Sr();let Er=e=>{let t=E??tt(e);t&&et.apply(t)},ei=e=>{y?.instant.getTime()!==e.instant.getTime()&&(vn?.cancelPending(!0),Ee(),y=e,er(),Er(e))},ti=()=>{O||y&&Er(y)};e.on(p.STYLE_LOAD,ti);let ni=()=>{wn.markStale(),U.dirty=!0,e.triggerRepaint()},ii=p5(e,e=>{e?ni():wn.reset()});return{updateSolarPosition:ei,updateMeshCacheBudget(t){c&&(t=Math.min(t??ft,ft));let n=t!==void 0&&Number.isFinite(t)&&t>0?t:void 0;if(!(w===n&&tr(e).filter(e=>e.providesTerrain).every(e=>T.has(e)&&T.get(e)===n))){w=n;for(let t of tr(e))t.providesTerrain&&(t.setCacheBudget?.(n),T.set(t,n));e.triggerRepaint()}},updateTerrain(t){if(l===t||(ye.cancel(),l=t,!t||V()))return;let n=H,r=B(n?.originLngLat);r&&(r.setMaterialColor(`#${M.getHexString()}`),r.setShadowView(gt),n&&r.adoptPresentation(n),H=r,P.layer.addRuntime(r),n&&P.layer.removeRuntime(n.id),gr(r),be=null,dn=!0,Ee(),se(),e.triggerRepaint())},updateTerrainColor(e){let t=new la(e);M.equals(t)||(Ee(),H?.setMaterialColor(e),U.atmosphericSky.updateGroundAlbedo(t),M=t)},updateMeshErrorTarget(t){if(S!==t){S=t;for(let n of tr(e))n.setErrorTargetOverride?.(t);e.triggerRepaint()}},updateBuildingAppearance(t){if(b.fullOpacity!==t.fullOpacity||b.uniformColor!==t.uniformColor||(b.uniformColorMix??1)!==(t.uniformColorMix??1)||(b.textureSaturation??1)!==(t.textureSaturation??1)||(b.textureBrightness??1)!==(t.textureBrightness??1)||(b.textureColorCorrection??!1)!==(t.textureColorCorrection??!1)){Ee(),vn?.invalidateContent(),b=t;for(let e of nt.values())e.updateBuildingAppearance(t);for(let n of tr(e))h||n.setShadowSimulationStyle?.(t);d7(P.layer.getScene(),V()),U.controller.invalidate(),U.dirty=!0,e.triggerRepaint()}},updateShadowQuality(e){c&&(e=bn.FPS_120),U.shadowQuality!==e&&(Ee(),U.shadowQuality=e,tn=Ct(pe(en,c),e),on=rn(),mn=C5(e),U.dirty=!0,er(),U.controller.invalidate())},updateRenderQuality(t){t=pe(t,c);let n=tn,r=Ct(t,U.shadowQuality);en={...t},tn=r;let i=n.shadowAdaptiveQuality!==r.shadowAdaptiveQuality;(i||n.shadowBufferLayout!==r.shadowBufferLayout)&&(mn=C5(U.shadowQuality)),(i||n.shadowBufferLayout!==r.shadowBufferLayout||n.shadowBufferFormat!==r.shadowBufferFormat||n.shadowSunDiscSamples!==r.shadowSunDiscSamples||n.shadowMsaaSamples!==r.shadowMsaaSamples||n.shadowGroundTexelFit!==r.shadowGroundTexelFit)&&(on=rn(),Ee(),n.shadowBufferLayout!==r.shadowBufferLayout&&(Cn(),dn=!0),(i||n.shadowGroundTexelFit!==r.shadowGroundTexelFit||n.shadowBufferLayout!==r.shadowBufferLayout)&&(U.dirty=!0,U.controller.invalidate()),wn.publish(),e.triggerRepaint())},updateSoftSunShadows(t){t&&=!c,Tt!==t&&(Ee(),Tt=t,Cn(),U.controller.setSoftSun(t),U.controller.invalidate(),U.dirty=!0,e.triggerRepaint())},updateTimeAnimating(t){k!==t&&(ye.cancel(),k=t,t&&vn?.pausePending(),t||(et.flush(),_t=-1/0,vt&&!A&&xt(mt),U.dirty=!0),e.triggerRepaint())},refreshProjectionDebug:ni,updateShadowIntensity(t){let n=ya(t,0,1);if(x!==n){Ee(),x=n,U.shadowIntensity=x;for(let e of U.controller.lights)e.shadow.intensity=x;e.triggerRepaint()}},updateMapStyleContentVisibility(t){m!==t&&(m=t,N(),e.triggerRepaint())},updateMapStyleElevationVisibility(t,n){P.setMapStyleElevationVisibility(t,n),e.triggerRepaint()},updateMapStyleLabelOverlayVisibility(t){P.setPointLabelOverlayVisible(t),e.triggerRepaint()},updateSunDebugVectorVisibility(t){U.sunVectorVisible!==t&&(Ee(),U.sunVectorVisible=t,U.sunVectorRoot.visible=t&&!!y,t?(U.frame.add(U.sunVectorRoot),we(async()=>{let{buildSunVector:e}=await import(`./shadow-sun-vector-BAI9mDaI.js`);return{buildSunVector:e}},__vite__mapDeps([0,1,2,3])).then(({buildSunVector:t})=>{if(O||!U.sunVectorVisible||U.sunVector)return;let n=t();U.sunVector=n,U.sunVectorRoot.add(n.root),n.update(U.center,U.directionToSun,U.sunVectorLengthMeters),n.root.visible=!0,U.sunVectorRoot.visible=!!y,e.triggerRepaint()}).catch(e=>{O||console.error(`Unable to load sun-vector diagnostics`,e)})):(U.frame.remove(U.sunVectorRoot),U.sunVector&&=(U.sunVectorRoot.remove(U.sunVector.root),U.sunVector.dispose(),null)),e.triggerRepaint())},updateAtmosphericLutUsage(t){(D.useTransmittanceLut!==t.useTransmittanceLut||D.useIrradianceLut!==t.useIrradianceLut)&&(Ee(),D={...D,...t},E=null,y&&(tt(y),ae()),e.triggerRepaint())},updateSunlightTint(t){let n=Number.isFinite(t)?ya(t,0,1):1;if((D.sunlightTint??1)!==n){if(Ee(),D={...D,sunlightTint:n},E=null,y){let e=tt(y);e&&et.apply(e)}e.triggerRepaint()}},dispose(){if(!O){O=!0,ye.dispose(),ii(),Cn(),wn.dispose(),sn&&window.clearTimeout(sn),et.dispose(),g5(e),e.off(p.STYLE_LOAD,ti),e.off(p.MOVE_START,ur),e.off(p.MOVE,dr),e.off(p.MOVE_END,fr),e.off(p.RESIZE,mr),yr(),Cr(),Tr(),mt=null,xt(null);for(let t of tr(e))t.setShadowSimulationStyle?.(null),t.setErrorTargetOverride?.(null);for(let e of nt.values())P.layer.hasRuntime(e.runtime.id)&&P.layer.removeRuntime(e.runtime.id);nt.clear();try{j?.()}catch{}j=null,P.layer.setMapStyleProjectionVisible?.(!0),_(),P.layer.hasRuntime(nr.id)&&P.layer.removeRuntime(nr.id),H&&P.layer.hasRuntime(H.id)&&P.layer.removeRuntime(H.id),ie.dispose(),w7(U),P.layer.setAccumulationController?.(null),P.release();try{e.isStyleLoaded()&&e.setLight(f)}catch{}}}}},y9=({tiledShadows:e=!1,libreMap:t,shadowAreaMeters:n,terrain:r,mapLibreTerrain:i,terrainQuality:a,location:o,state:s,dateState:c,setDateState:l})=>{let u=Z.useRef(null),d=dp(t),f=nm({dateState:c,setDateState:l,location:o,shadowState:s,onFrame:e=>{s.enabled&&u.current?.updateSolarPosition(rt(e,o))}}),m=Z.useMemo(()=>da(r?{...r,geometryProjection:s.terrainGeometryProjection??r.geometryProjection??`ecef`}:void 0,Tn(s.shadowQuality),s.terrainErrorTarget),[r,s.shadowQuality,s.terrainErrorTarget,s.terrainGeometryProjection]),h=Z.useRef(m);h.current=m;let[g,_]=Z.useState(0);return Z.useEffect(()=>{if(!t||!s.enabled)return;let e=null,r=null,o=null,c=()=>{t.off(p.STYLE_DATA,l),t.off(p.STYLE_LOAD,l),t.off(p.IDLE,l)},l=()=>{!e&&r===null&&o===null&&t.isStyleLoaded()&&(r=requestAnimationFrame(()=>{r=null,o=setTimeout(()=>{o=null,t.isStyleLoaded()&&(c(),e=v9(t,{shadowAreaMeters:n,terrain:h.current,mapLibreTerrain:i,terrainQuality:a}),u.current=e,_(e=>e+1))},0)}))};return t.on(p.STYLE_DATA,l),t.on(p.STYLE_LOAD,l),t.on(p.IDLE,l),l(),()=>{c(),r!==null&&cancelAnimationFrame(r),o!==null&&clearTimeout(o),u.current=null,e?.dispose(),e=null}},[t,n,s.enabled,i,a]),Z.useEffect(()=>{u.current?.updateTerrain(m)},[m,g]),Z.useEffect(()=>{if(!s.enabled)return;let e=f.current??c;u.current?.updateSolarPosition(rt(e,o))},[f,c,o,s.enabled,g]),Z.useEffect(()=>{s.enabled&&u.current?.updateShadowQuality(Tn(s.shadowQuality))},[s.enabled,s.shadowQuality,g]),Z.useEffect(()=>{s.enabled&&u.current?.updateRenderQuality({shadowAdaptiveQuality:s.shadowAdaptiveQuality,shadowBufferLayout:e?s.shadowBufferLayout:void 0,shadowBufferFormat:s.shadowBufferFormat,shadowSunDiscSamples:s.shadowSunDiscSamples,shadowMsaaSamples:s.shadowMsaaSamples,shadowGroundTexelFit:s.shadowGroundTexelFit})},[s.enabled,e,s.shadowAdaptiveQuality,s.shadowBufferLayout,s.shadowBufferFormat,s.shadowSunDiscSamples,s.shadowMsaaSamples,s.shadowGroundTexelFit,g]),Z.useEffect(()=>{s.enabled&&u.current?.updateMeshErrorTarget(s.meshErrorTarget??null)},[s.enabled,s.meshErrorTarget,g]),Z.useEffect(()=>{s.enabled&&u.current?.updateMeshCacheBudget(s.meshCacheBudgetBytes)},[s.enabled,s.meshCacheBudgetBytes,g]),Z.useEffect(()=>{s.enabled&&u.current?.updateSoftSunShadows(s.softSunShadows??!0)},[s.enabled,s.softSunShadows,g]),Z.useEffect(()=>{s.enabled&&u.current?.updateTimeAnimating((s.isAnimating??!1)||d)},[s.enabled,s.isAnimating,d,g]),Z.useEffect(()=>{s.enabled&&u.current?.updateShadowIntensity(s.shadowIntensity??.8)},[s.enabled,s.shadowIntensity,g]),Z.useEffect(()=>{s.enabled&&u.current?.updateMapStyleContentVisibility(s.showMapStyleContent??!0)},[s.enabled,s.showMapStyleContent,g]),Z.useEffect(()=>{s.enabled&&u.current?.updateMapStyleLabelOverlayVisibility((s.showMapStyleContent??!0)&&(s.showMapStyleLabels??!0))},[s.enabled,s.showMapStyleContent,s.showMapStyleLabels,g]),Z.useEffect(()=>{s.enabled&&u.current?.updateMapStyleElevationVisibility(s.showMapStyleElevationLines??!0,s.showMapStyleElevationLabels??!0)},[s.enabled,s.showMapStyleElevationLines,s.showMapStyleElevationLabels,g]),Z.useEffect(()=>{s.enabled&&u.current?.updateSunDebugVectorVisibility((s.showProjectionDebugView??!1)&&(s.showSunDebugVector??!0))},[s.enabled,s.showProjectionDebugView,s.showSunDebugVector,g]),Z.useEffect(()=>{if(!t)return;let e=s.enabled&&(s.showProjectionDebugView??!1)&&(s.showTileBounds??!0);if(!e)return;let n=new Set,r=()=>{let r=tr(t);for(let e of n)r.includes(e)||n.delete(e);for(let t of r)n.has(t)||(t.setTileBoundsVisible?.(e),n.add(t))};r();let i=St(t,r);return()=>{i();for(let e of tr(t))e.setTileBoundsVisible?.(!1)}},[t,g,s.enabled,s.showProjectionDebugView,s.showTileBounds]),Z.useEffect(()=>{s.enabled&&u.current?.updateAtmosphericLutUsage({useTransmittanceLut:s.useTransmittanceLut??!0,useIrradianceLut:s.useSkyIrradianceLut??!0})},[s.enabled,s.useSkyIrradianceLut,s.useTransmittanceLut,g]),Z.useEffect(()=>{s.enabled&&u.current?.updateSunlightTint(s.sunlightTint??.8)},[s.enabled,s.sunlightTint,g]),Z.useEffect(()=>{s.enabled&&u.current?.updateTerrainColor(s.terrainColor??`#d3d3d3`)},[s.enabled,s.terrainColor,g]),Z.useEffect(()=>{s.enabled&&u.current?.updateBuildingAppearance({fullOpacity:s.buildingsFullOpacity??!0,uniformColor:s.buildingColor??`#ffffff`,uniformColorMix:ya(s.buildingColorMix??0,0,1),textureColorCorrection:s.meshTextureColorCorrection??!0,textureSaturation:ya(s.meshTextureSaturation??1,0,1),textureBrightness:ya(s.meshTextureBrightness??2.5,sn,4)})},[s.buildingColor,s.buildingColorMix,s.buildingsFullOpacity,s.enabled,s.meshTextureSaturation,s.meshTextureBrightness,s.meshTextureColorCorrection,g]),null},b9=e=>({...e,animationMode:_i.DAY,animationSpeed:4,isAnimating:!1,shadowIntensity:sr,meshTextureColorCorrection:!0,showSunDebugVector:!0,showTileBounds:!0,showProjectionDebugView:!1,showDisplaySettings:!1,showMapStyleContent:!0,showMapStyleLabels:!0,showMapStyleElevationLines:!0,showMapStyleElevationLabels:!0,useTransmittanceLut:!0,useSkyIrradianceLut:!0,sunlightTint:ui,shadowBufferLayout:void 0,shadowBufferFormat:void 0,shadowSunDiscSamples:void 0,shadowMsaaSamples:void 0,shadowGroundTexelFit:void 0,shadowAdaptiveQuality:void 0}),x9=({location:e,state:t,setState:n,dateState:r,setDateState:i})=>{let a=t.animationMode??_i.DAY,o=t.animationSpeed??4,s=(t,n)=>i(ap(r,r.year,h(r.year,t,n),e));return Q.jsxs(Q.Fragment,{children:[Q.jsxs(`section`,{className:`min-w-0`,children:[Q.jsx(`h3`,{className:`mb-1.5 text-xs font-medium uppercase tracking-wide text-neutral-500`,children:`Datum`}),Q.jsxs(`div`,{className:`grid grid-cols-2 gap-2`,"data-test-id":`shadow-date-shortcuts`,children:[Q.jsx(`button`,{type:`button`,className:gp,onClick:()=>i(op(r,e)),children:`Heute`}),Q.jsx(`button`,{type:`button`,className:gp,onClick:()=>s(2,21),children:`21. März`}),Q.jsx(`button`,{type:`button`,className:gp,onClick:()=>s(5,21),children:`21. Juni`}),Q.jsx(`button`,{type:`button`,className:gp,onClick:()=>s(11,21),children:`21. Dezember`})]})]}),Q.jsxs(`section`,{children:[Q.jsx(`h3`,{className:`mb-1.5 text-xs font-medium uppercase tracking-wide text-neutral-500`,children:`Uhrzeit`}),Q.jsx(`div`,{className:`grid grid-cols-4 gap-2`,children:[9,12,15,18].map(t=>Q.jsx(`button`,{type:`button`,className:gp,onClick:()=>i(ip(r,{...r,minutes:t*60},e)),children:xp(t)},t))})]}),Q.jsxs(`section`,{children:[Q.jsx(`h3`,{className:`mb-1.5 text-xs font-medium uppercase tracking-wide text-neutral-500`,children:`Animation`}),Q.jsxs(`div`,{className:`flex flex-wrap items-center gap-x-3 gap-y-2`,children:[Q.jsx(`div`,{className:`flex shrink-0 overflow-hidden rounded-md border border-neutral-300`,children:[[_i.DAY,`Tagesverlauf`],[_i.YEAR,`Jahresverlauf`]].map(([e,r])=>Q.jsx(`button`,{type:`button`,className:`${_p} ${a===e?`bg-amber-50 font-medium text-amber-700`:`bg-white`}`,"aria-pressed":a===e,onClick:()=>{let r=e;n({...t,animationMode:r,isAnimating:a!==r||!t.isAnimating})},children:r},e))}),Q.jsx(em,{value:o,onChange:e=>n({...t,animationSpeed:e})})]})]})]})},S9=({location:e,state:t,setState:n,dateState:r,setDateState:i})=>{let a=Z.useMemo(()=>rt(r,e),[r,e]);return Q.jsx(`div`,{className:`w-full`,"data-test-id":`shadow-simulation-secondary-panel`,children:Q.jsxs(`div`,{className:`grid grid-cols-1 gap-x-8 gap-y-4 lg:grid-cols-2`,children:[Q.jsx(x9,{location:e,state:t,setState:n,dateState:r,setDateState:i}),Q.jsxs(`div`,{className:`flex flex-wrap items-center justify-between gap-x-4 gap-y-2 self-end text-sm`,children:[Q.jsxs(`span`,{className:`whitespace-nowrap tabular-nums text-neutral-500`,children:[`Höhe `,a.elevationDegrees.toFixed(0),`° · Azimut`,` `,a.azimuthDegrees.toFixed(0),`°`]}),Q.jsxs(`button`,{type:`button`,className:`flex items-center gap-2 whitespace-nowrap text-neutral-600 hover:text-amber-700`,onClick:()=>{n(b9(t)),i(sp(r,e))},children:[Q.jsx(Ee,{icon:x}),`Zurücksetzen`]})]})]})})},C9=({config:e,libreMap:t,location:n,state:r,setState:i,dateState:a,setDateState:o})=>{let[s,c]=Z.useState(!1);return Q.jsxs(`div`,{className:`w-full`,"data-test-id":`shadow-simulation-ribbon`,children:[Q.jsxs(`div`,{className:`flex items-center gap-1.5`,children:[Q.jsx(Ep,{config:e,libreMap:t,state:r,setState:i,dateState:a,setDateState:o}),Q.jsx(`button`,{type:`button`,className:`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-gray-600 hover:bg-black/5`,"aria-label":s?`Einstellungen ausblenden`:`Einstellungen anzeigen`,"aria-expanded":s,onClick:()=>c(!s),"data-test-id":`shadow-simulation-ribbon-toggle`,children:Q.jsx(Ee,{icon:s?_e:T})})]}),s&&Q.jsx(`div`,{className:`mt-2 border-0 border-t border-solid border-gray-200 pt-2`,children:Q.jsx(S9,{location:n,state:r,setState:i,dateState:a,setDateState:o})})]})},w9=Z.lazy(()=>we(()=>import(`./ShadowProjectionDebugView-LwZrPWuT.js`).then(e=>({default:e.ShadowProjectionDebugView})),__vite__mapDeps([4,2,1,3,5,6]))),T9=Z.lazy(()=>we(()=>import(`./ShadowSimulationDisplaySettingsPanel-CdPn-DLy.js`).then(e=>({default:e.ShadowSimulationDisplaySettingsPanel})),__vite__mapDeps([7,2,1,3,6,5]))),E9=Z.lazy(()=>we(()=>import(`./ShadowSimulationCurveSettings-U2encrYg.js`).then(e=>({default:e.ShadowSimulationCurveSettings})),__vite__mapDeps([8,2,1,3,6]))),eS=`#1677ff`,tS=({config:e,debugEnabled:t=!0,displaySettingsEnabled:n=!0,libreMap:r,targeted:i,sharedState:a,setSharedState:o,sharedDateState:s,setSharedDateState:c})=>{let{year:l,initialDayOfYear:u,initialMinutes:d,latitude:f=j.latitude,longitude:p=j.longitude,timeZone:m=ee,shadowAreaMeters:h,terrain:g,terrainSources:_,mapLibreTerrain:v,controlPosition:y=`topleft`,controlOrder:b=70,experimentalTiledShadows:x=!1}=e??{},S=hp(r,f,p),C=Z.useMemo(()=>de({terrain:g,terrainSources:_}),[g,_]),w=Z.useMemo(()=>s??se({year:l,initialDayOfYear:u,initialMinutes:d,timeZone:m},S),[s,u,d,S,m,l]),T=a??C,E=Z.useMemo(()=>t?T:{...T,showProjectionDebugView:!1,showTileDiagnostics:!1},[t,T]),D=s??w,O=Z.useMemo(()=>_??(g?[{label:g.id,terrain:g}]:void 0),[g,_]),k=O?.find(({terrain:e})=>e.id===T.terrainSourceId)?.terrain??O?.[0]?.terrain;return Z.useEffect(()=>{a||o(C)},[C,o,a]),Z.useEffect(()=>{s||c(w)},[w,c,s]),i?Q.jsx(C9,{config:e,libreMap:r,location:S,state:T,setState:o,dateState:D,setDateState:c}):Q.jsxs(Q.Fragment,{children:[Q.jsx(Ta,{position:y,order:b,children:Q.jsx(bi,{title:T.enabled?`Schattensimulation ausschalten`:`Schattensimulation einschalten`,placement:`right`,children:Q.jsx(be,{disabled:!r,onClick:()=>o({...T,enabled:!T.enabled}),dataTestId:`shadow-simulation-control-button`,"aria-label":T.enabled?`Schattensimulation ausschalten`:`Schattensimulation einschalten`,"aria-pressed":T.enabled,children:Q.jsx(Ee,{icon:Si,style:T.enabled?{color:eS}:void 0})})})}),Q.jsx(y9,{tiledShadows:x,libreMap:r,shadowAreaMeters:h,terrain:k,mapLibreTerrain:v,terrainQuality:T.terrainQuality,location:S,state:E,dateState:D,setDateState:c}),T.controlStyle===P.CURVE&&Q.jsx(Z.Suspense,{fallback:null,children:Q.jsx(E9,{location:S,dateState:D,setDateState:c,onClose:()=>o({...T,controlStyle:P.QUICK})})}),n&&T.showDisplaySettings&&Q.jsx(Z.Suspense,{fallback:null,children:Q.jsx(T9,{tiledShadows:x,debugEnabled:t,state:T,setState:o,terrainSources:O,map:r})}),t&&T.enabled&&T.showProjectionDebugView&&r&&Q.jsx(Z.Suspense,{fallback:null,children:Q.jsx(w9,{map:r,solarPosition:rt(D,S),settings:{showSunDebugVector:T.showSunDebugVector??!0,showTileBounds:T.showTileBounds??!0},onSettingsChange:e=>o({...T,...e}),onClose:()=>o({...T,showProjectionDebugView:!1})})})]})},nS=({state:e,setState:t,displaySettingsEnabled:n=!0})=>{let r=e.shadowIntensity??.8;return Q.jsxs(`div`,{className:`flex w-full min-w-0 items-center gap-2`,"data-test-id":`shadow-simulation-intensity-control`,children:[Q.jsx(`label`,{className:`mb-0 whitespace-nowrap text-[15px]`,htmlFor:`shadow-simulation-intensity`,children:`Intensität:`}),Q.jsx(`input`,{id:`shadow-simulation-intensity`,type:`range`,min:0,max:1,step:.01,value:r,onChange:n=>t({...e,shadowIntensity:Number(n.currentTarget.value)}),className:`shadow-simulation-range min-w-0 flex-1 cursor-pointer`,style:Sp(r,0,1),"aria-label":`Schattenintensität`,"data-test-id":`shadow-simulation-intensity`}),Q.jsxs(`span`,{className:`w-10 whitespace-nowrap text-right text-sm tabular-nums`,children:[Math.round(r*100),`%`]}),n&&Q.jsx(`button`,{type:`button`,className:`inline-flex items-center justify-center p-1 text-neutral-700 hover:text-amber-700`,"aria-label":`Darstellungseinstellungen`,title:`Darstellungseinstellungen`,"aria-expanded":e.showDisplaySettings??!1,onClick:()=>t({...e,showDisplaySettings:!e.showDisplaySettings}),"data-test-id":`shadow-simulation-display-settings`,children:Q.jsx(Ee,{icon:na})})]})},rS=t({DEFAULT_SHADOW_SIMULATION_TIME_ZONE:()=>ee,SHADOW_TERRAIN_QUALITY:()=>ht,ShadowAnimationSpeedControl:()=>em,ShadowSimulationHeaderControlsView:()=>Ep,ShadowSimulationIntensityControl:()=>nS,ShadowSimulationView:()=>tS,clampShadowSimulationSelectionToDaylight:()=>c,formatShadowSelection:()=>mr,getSolarPosition:()=>rt,renderShadowReceiverObject:()=>im,useShadowAnimation:()=>nm});export{v5 as a,nm as c,vp as d,xf as f,d5 as i,yp as l,m5 as n,f5 as o,yf as p,h5 as r,im as s,rS as t,bp as u};