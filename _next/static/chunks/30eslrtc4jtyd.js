(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,835259,e=>{"use strict";var t=e.i(474076),a=e.i(271645),i=e.i(753034),n=e.i(737806),r=e.i(947414);function s({children:e,...o}){let l=(0,a.useContext)(n.f);(o={...l,...o}).transition=(0,i.f)(o.transition,l.transition),o.isStatic=(0,r.f)(()=>o.isStatic);let d=(0,a.useMemo)(()=>o,[JSON.stringify(o.transition),o.transformPagePoint,o.reducedMotion,o.skipAnimations,o.isValidProp]);return(0,t.jsx)(n.f.Provider,{value:d,children:e})}e.s(["MotionProvider",0,function({children:e}){return(0,t.jsx)(s,{reducedMotion:"user",transition:{duration:.5,ease:[.2,.8,.2,1]},children:e})}],835259)},663780,e=>{"use strict";var t=e.i(474076),a=e.i(271645),i=e.i(522016),n=e.i(456420);let r={name:"menu",size:24,node:[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]]};r.node;let s=(0,n.f)(r),o={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};o.node;let l=(0,n.f)(o);var d=e.i(605500),d=d;function c({small:e=!1,className:a=""}){return(0,t.jsx)(i.default,{href:"/","aria-label":"PLUCO home",className:`focus-ring flex items-center justify-center ${a}`,children:(0,t.jsx)(d.Image,{src:"/pluco-network/brand/pluco-white.png",alt:"PLUCO",width:2946,height:1474,priority:!0,style:{filter:"var(--logo-filter)"},className:e?"h-6 w-auto object-contain sm:h-7":"h-8 w-auto object-contain sm:h-9"})})}var f=e.i(270904);let h={name:"chevron-down",size:24,node:[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]};h.node;let b=(0,n.f)(h);var p=e.i(367784),u=e.i(482022),m=e.i(864155),g=e.i(96315),x=e.i(437799),w=e.i(467161),y=e.i(733209);function v({className:e=""}){let{account:n,connecting:r,onBase:s,switchToBase:o,disconnect:l,activeName:d,clearError:c,hasWallet:h,adopt:C,reportError:k,error:j,namespace:z}=(0,x.useWallet)(),[$,M]=(0,a.useState)(!1),N=(0,a.useRef)(null);if((0,a.useEffect)(()=>{function e(e){N.current&&!N.current.contains(e.target)&&M(!1)}return document.addEventListener("mousedown",e),()=>document.removeEventListener("mousedown",e)},[]),!n){let a=(0,y.f)("focus-ring inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-[13px] font-medium text-paper transition hover:border-paper/40 hover:bg-paper/[.06]",e);return r?(0,t.jsxs)("button",{type:"button",disabled:!0,className:a+" opacity-60",children:[(0,t.jsx)(f.f,{size:14,strokeWidth:1.75}),"Connecting…"]}):(0,t.jsxs)("div",{className:"relative",ref:N,children:[(0,t.jsxs)("button",{type:"button",onClick:()=>M(!$),className:a,children:[(0,t.jsx)(f.f,{size:14,strokeWidth:1.75}),"Log in",(0,t.jsx)(b,{size:13,strokeWidth:1.75})]}),$&&(0,t.jsxs)("div",{className:"absolute right-0 top-[52px] z-50 w-[300px] border border-line-strong bg-surface p-2 shadow-[0_24px_70px_rgba(0,0,0,.45)]",children:[(0,t.jsx)("p",{className:"px-2 pb-2 pt-1 text-[10px] uppercase tracking-[.2em] text-faint",children:"Create account or log in"}),(0,t.jsx)(w.f,{disabled:!h,onConnected:(e,t,a)=>{C(e,t,a),M(!1)},onError:e=>k(e)}),(0,t.jsxs)(i.default,{href:"/connect",onClick:()=>M(!1),className:"mt-2 flex w-full items-center gap-2 border-t border-line px-3 py-2.5 text-[12px] text-body hover:bg-paper/[.06]",children:[(0,t.jsx)(g.f,{size:13})," Continue with email"]}),j&&(0,t.jsx)("p",{className:"px-3 pb-2 pt-1 text-[11px] leading-5 text-gold",children:j})]})]})}return(0,t.jsxs)("div",{className:"relative",ref:N,children:[(0,t.jsxs)("button",{type:"button",onClick:()=>M(!$),className:(0,y.f)("focus-ring inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-4 text-[13px] font-medium text-paper transition hover:border-paper/40 hover:bg-paper/[.06]",e),children:[!s&&(0,t.jsx)(m.f,{size:13,className:"text-gold",strokeWidth:2}),(0,t.jsx)("span",{className:"num",children:(0,x.shortAddress)(n)}),(0,t.jsx)(b,{size:13,strokeWidth:1.75})]}),$&&(0,t.jsxs)("div",{className:"absolute right-0 top-[52px] z-50 w-[248px] border border-line-strong bg-surface p-2 shadow-[0_24px_70px_rgba(0,0,0,.45)]",children:[(0,t.jsxs)("p",{className:"px-3 pb-2 pt-1 text-[10px] uppercase tracking-[.2em] text-faint",children:[d||"Wallet"," ·"," ",s?"Base":"Wrong network"]}),"eip155"===z&&!s&&(0,t.jsxs)("button",{type:"button",onClick:()=>o(),className:"mb-1 flex w-full items-center gap-2 px-3 py-2.5 text-left text-[12px] text-gold hover:bg-paper/[.06]",children:[(0,t.jsx)(m.f,{size:13})," Switch to Base"]}),(0,t.jsxs)(i.default,{href:"/connect",onClick:()=>M(!1),className:"flex w-full items-center gap-2 px-3 py-2.5 text-[12px] text-body hover:bg-paper/[.06]",children:[(0,t.jsx)(f.f,{size:13})," Account"]}),(0,t.jsxs)("a",{href:"https://basescan.org/address/"+n,target:"_blank",rel:"noreferrer",className:"flex w-full items-center gap-2 px-3 py-2.5 text-[12px] text-body hover:bg-paper/[.06]",children:[(0,t.jsx)(u.f,{size:13})," View on BaseScan"]}),(0,t.jsxs)("button",{type:"button",onClick:()=>{l(),M(!1)},className:"flex w-full items-center gap-2 px-3 py-2.5 text-left text-[12px] text-body hover:bg-paper/[.06]",children:[(0,t.jsx)(p.f,{size:13})," Sign out"]})]})]})}let C=[["Marketplace","/marketplace"],["Mint","/mint"],["Sell","/sell"]],k=[["Protocol","/protocol"],["About","/about"]];e.s(["Navbar",0,function(){let[e,n]=(0,a.useState)(!1);return(0,t.jsxs)("header",{className:"fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/85 backdrop-blur-xl",children:[(0,t.jsxs)("div",{className:"wrap relative flex h-16 items-center md:grid md:grid-cols-[1fr_auto_1fr]",children:[(0,t.jsx)("nav",{className:"hidden items-center gap-7 md:flex","aria-label":"Primary",children:C.map(([e,a])=>(0,t.jsx)(i.default,{className:"focus-ring text-[13px] text-body transition hover:text-paper",href:a,children:e},a))}),(0,t.jsx)("div",{className:"absolute left-1/2 flex -translate-x-1/2 justify-center md:static md:col-start-2 md:row-start-1 md:translate-x-0",children:(0,t.jsx)(c,{})}),(0,t.jsxs)("div",{className:"ml-auto flex items-center justify-end gap-7 md:col-start-3 md:row-start-1 md:ml-0 md:gap-7",children:[(0,t.jsx)("nav",{className:"hidden items-center gap-7 md:flex","aria-label":"Secondary",children:k.map(([e,a])=>(0,t.jsx)(i.default,{className:"focus-ring text-[13px] text-body transition hover:text-paper",href:a,children:e},a))}),(0,t.jsx)("div",{className:"hidden md:block",children:(0,t.jsx)(v,{})}),(0,t.jsx)("button",{"aria-label":"Toggle navigation",onClick:()=>n(!e),className:"focus-ring rounded-full border border-line p-2 md:hidden",children:e?(0,t.jsx)(l,{size:18}):(0,t.jsx)(s,{size:18})})]})]}),e&&(0,t.jsx)("div",{className:"border-t border-line bg-ink px-6 py-3 md:hidden",children:(0,t.jsxs)("nav",{className:"grid gap-1","aria-label":"Mobile",children:[[...C,...k].map(([e,a])=>(0,t.jsx)(i.default,{onClick:()=>n(!1),className:"py-2.5 text-[15px] text-body",href:a,children:e},a)),(0,t.jsx)("div",{className:"mt-3",children:(0,t.jsx)(v,{})})]})})]})}],663780)},467161,e=>{"use strict";var t=e.i(474076),a=e.i(271645),i=e.i(976249),n=e.i(768877),r=e.i(632781),s=e.i(281673),o=e.i(270904);let l=[{id:"metamask",label:"MetaMask",namespace:"eip155",hint:"Base mainnet"},{id:"walletConnect",label:"WalletConnect",namespace:"eip155",hint:"QR / any EVM wallet"}];function d(e){let t=e?.message??"";return/reject|denied|cancel/i.test(t)?"Wallet selection cancelled.":t||"Could not connect the wallet."}e.s(["f",0,function({onConnected:e,onError:c,disabled:f=!1,className:h=""}){let[b,p]=(0,a.useState)(null),u=(0,a.useCallback)(()=>p(null),[]),m=(0,i.f)({namespace:"eip155",onSuccess:t=>{u(),e(t.address,"eip155","EVM wallet")},onError:e=>{u(),c(d(e))}});return(0,t.jsx)("div",{className:"grid gap-2 "+h,children:l.map(e=>{let a=b===e.id,i="walletConnect"===e.id?s.f:o.f;return(0,t.jsxs)("button",{type:"button",onClick:()=>{c(""),p(e.id),m.connect(e.id).catch(e=>{p(null),c(d(e instanceof Error?e:Error("Could not connect the wallet.")))})},disabled:f||null!==b,className:"focus-ring flex h-12 items-center gap-3 border border-line-strong px-4 text-left text-[13px] font-medium text-paper transition hover:border-paper/40 hover:bg-paper/[.06] disabled:opacity-60",children:[a?(0,t.jsx)(r.f,{size:15,strokeWidth:1.75,className:"animate-spin"}):(0,t.jsx)(i,{size:15,strokeWidth:1.75}),(0,t.jsx)("span",{className:"flex-1",children:a?"Waiting for "+e.label+"…":e.label}),(0,t.jsx)("span",{className:"hidden text-[11px] font-normal text-faint sm:block",children:e.hint}),(0,t.jsx)(n.f,{size:14,className:"text-faint"})]},e.id)})})}])},383227,e=>{"use strict";e.i(812207);var t=e.i(108285),a=e.i(654479);e.i(374576);var i=e.i(120119),n=e.i(162611),r=e.i(459088),s=e.i(645975),o=e.i(315193);let l=o.m`
  :host {
    display: flex;
  }

  :host([data-size='sm']) > svg {
    width: 12px;
    height: 12px;
  }

  :host([data-size='md']) > svg {
    width: 16px;
    height: 16px;
  }

  :host([data-size='lg']) > svg {
    width: 24px;
    height: 24px;
  }

  :host([data-size='xl']) > svg {
    width: 32px;
    height: 32px;
  }

  svg {
    animation: rotate 1.4s linear infinite;
    color: var(--local-color);
  }

  :host([data-size='md']) > svg > circle {
    stroke-width: 6px;
  }

  :host([data-size='sm']) > svg > circle {
    stroke-width: 8px;
  }

  @keyframes rotate {
    100% {
      transform: rotate(360deg);
    }
  }
`;var d=function(e,t,a,i){var n,r=arguments.length,s=r<3?t:null===i?i=Object.getOwnPropertyDescriptor(t,a):i;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,a,i);else for(var o=e.length-1;o>=0;o--)(n=e[o])&&(s=(r<3?n(s):r>3?n(t,a,s):n(t,a))||s);return r>3&&s&&Object.defineProperty(t,a,s),s};let c=class extends t.f{constructor(){super(...arguments),this.color="primary",this.size="lg"}render(){let e={primary:n.i.tokens.theme.textPrimary,secondary:n.i.tokens.theme.textSecondary,tertiary:n.i.tokens.theme.textTertiary,invert:n.i.tokens.theme.textInvert,error:n.i.tokens.core.textError,warning:n.i.tokens.core.textWarning,"accent-primary":n.i.tokens.core.textAccentPrimary};return this.style.cssText=`
      --local-color: ${"inherit"===this.color?"inherit":e[this.color]};
      `,this.dataset.size=this.size,a.c`<svg viewBox="0 0 16 17" fill="none">
      <path
        d="M8.75 2.65625V4.65625C8.75 4.85516 8.67098 5.04593 8.53033 5.18658C8.38968 5.32723 8.19891 5.40625 8 5.40625C7.80109 5.40625 7.61032 5.32723 7.46967 5.18658C7.32902 5.04593 7.25 4.85516 7.25 4.65625V2.65625C7.25 2.45734 7.32902 2.26657 7.46967 2.12592C7.61032 1.98527 7.80109 1.90625 8 1.90625C8.19891 1.90625 8.38968 1.98527 8.53033 2.12592C8.67098 2.26657 8.75 2.45734 8.75 2.65625ZM14 7.90625H12C11.8011 7.90625 11.6103 7.98527 11.4697 8.12592C11.329 8.26657 11.25 8.45734 11.25 8.65625C11.25 8.85516 11.329 9.04593 11.4697 9.18658C11.6103 9.32723 11.8011 9.40625 12 9.40625H14C14.1989 9.40625 14.3897 9.32723 14.5303 9.18658C14.671 9.04593 14.75 8.85516 14.75 8.65625C14.75 8.45734 14.671 8.26657 14.5303 8.12592C14.3897 7.98527 14.1989 7.90625 14 7.90625ZM11.3588 10.9544C11.289 10.8846 11.2062 10.8293 11.115 10.7915C11.0239 10.7538 10.9262 10.7343 10.8275 10.7343C10.7288 10.7343 10.6311 10.7538 10.54 10.7915C10.4488 10.8293 10.366 10.8846 10.2963 10.9544C10.2265 11.0241 10.1711 11.107 10.1334 11.1981C10.0956 11.2893 10.0762 11.387 10.0762 11.4856C10.0762 11.5843 10.0956 11.682 10.1334 11.7731C10.1711 11.8643 10.2265 11.9471 10.2963 12.0169L11.7106 13.4312C11.8515 13.5721 12.0426 13.6513 12.2419 13.6513C12.4411 13.6513 12.6322 13.5721 12.7731 13.4312C12.914 13.2904 12.9932 13.0993 12.9932 12.9C12.9932 12.7007 12.914 12.5096 12.7731 12.3687L11.3588 10.9544ZM8 11.9062C7.80109 11.9062 7.61032 11.9853 7.46967 12.1259C7.32902 12.2666 7.25 12.4573 7.25 12.6562V14.6562C7.25 14.8552 7.32902 15.0459 7.46967 15.1866C7.61032 15.3272 7.80109 15.4062 8 15.4062C8.19891 15.4062 8.38968 15.3272 8.53033 15.1866C8.67098 15.0459 8.75 14.8552 8.75 14.6562V12.6562C8.75 12.4573 8.67098 12.2666 8.53033 12.1259C8.38968 11.9853 8.19891 11.9062 8 11.9062ZM4.64125 10.9544L3.22688 12.3687C3.08598 12.5096 3.00682 12.7007 3.00682 12.9C3.00682 13.0993 3.08598 13.2904 3.22688 13.4312C3.36777 13.5721 3.55887 13.6513 3.75813 13.6513C3.95738 13.6513 4.14848 13.5721 4.28937 13.4312L5.70375 12.0169C5.84465 11.876 5.9238 11.6849 5.9238 11.4856C5.9238 11.2864 5.84465 11.0953 5.70375 10.9544C5.56285 10.8135 5.37176 10.7343 5.1725 10.7343C4.97324 10.7343 4.78215 10.8135 4.64125 10.9544ZM4.75 8.65625C4.75 8.45734 4.67098 8.26657 4.53033 8.12592C4.38968 7.98527 4.19891 7.90625 4 7.90625H2C1.80109 7.90625 1.61032 7.98527 1.46967 8.12592C1.32902 8.26657 1.25 8.45734 1.25 8.65625C1.25 8.85516 1.32902 9.04593 1.46967 9.18658C1.61032 9.32723 1.80109 9.40625 2 9.40625H4C4.19891 9.40625 4.38968 9.32723 4.53033 9.18658C4.67098 9.04593 4.75 8.85516 4.75 8.65625ZM4.2875 3.88313C4.1466 3.74223 3.95551 3.66307 3.75625 3.66307C3.55699 3.66307 3.3659 3.74223 3.225 3.88313C3.0841 4.02402 3.00495 4.21512 3.00495 4.41438C3.00495 4.61363 3.0841 4.80473 3.225 4.94562L4.64125 6.35813C4.78215 6.49902 4.97324 6.57818 5.1725 6.57818C5.37176 6.57818 5.56285 6.49902 5.70375 6.35813C5.84465 6.21723 5.9238 6.02613 5.9238 5.82688C5.9238 5.62762 5.84465 5.43652 5.70375 5.29563L4.2875 3.88313Z"
        fill="currentColor"
      />
    </svg>`}};c.styles=[r.e,l],d([(0,i.f)()],c.prototype,"color",void 0),d([(0,i.f)()],c.prototype,"size",void 0),c=d([(0,s.f)("wui-loading-spinner")],c),e.s([],383227)},976249,e=>{"use strict";var t=e.i(271645);let a=new Set(["children","localName","ref","style","className"]),i=new WeakMap,n=(e,t,a,n,r)=>{let s,o,l=r?.[t];void 0===l?(e[t]=a,null==a&&t in HTMLElement.prototype&&e.removeAttribute(t)):a!==n&&(void 0===(s=i.get(e))&&i.set(e,s=new Map),o=s.get(l),void 0!==a?void 0===o?(s.set(l,o={handleEvent:a}),e.addEventListener(l,o)):o.handleEvent=a:void 0!==o&&(s.delete(l),e.removeEventListener(l,o)))};var r=e.i(344169),s=e.i(365801);let o=new WeakMap;function l(e,a){let i=null==a?void 0:a.sync,n=(0,t.useMemo)(()=>e&&new WeakMap,[e]),l=(0,t.useRef)(void 0),d=!0,c=(0,t.useSyncExternalStore)((0,t.useCallback)(t=>{let a=(0,s.i)(e,t,i);return t(),a},[e,i]),()=>{let t=(0,s.D)(e);try{if(!d&&l.current&&!(0,r.C)(l.current,t,n,new WeakMap))return l.current}catch(e){}return t},()=>(0,s.D)(e));d=!1,(0,t.useLayoutEffect)(()=>{l.current=c});let f=(0,t.useMemo)(()=>new WeakMap,[]);return(0,r.E)(c,n,f,o)}var d=e.i(960398),c=e.i(149454),f=e.i(468883),h=e.i(803468),b=e.i(221728),p=e.i(742710),u=e.i(886259),m=e.i(227302),g=e.i(364258),x=e.i(247167);let w={SECURE_SITE_ORIGIN:(void 0!==x.default&&void 0!==x.default.env?x.default.env.NEXT_PUBLIC_SECURE_SITE_ORIGIN:void 0)||"https://secure.walletconnect.org",Socials:["google","github","apple","facebook","x","discord","farcaster"],Email:"email",WalletButtonsIds:{coinbase:"d0ca99ff52b99abc48743dad0f7fc891e041be73574f7fac4afe5d4bb83845c8",metamask:"c57ca95b47569778a828d19178114f4db188b89b763c899ba0be274e97267d96",trust:"4622a2b2d6af1c9844944291e5e7351a6aa24cd7b23099efac1b2fd875da31a0",okx:"971e689d0a5be527bac79629b4ee9b925e82208e5168b733496a09c0faed0709",bitget:"38f5d18bd8522c244bdd70cb4a68e0e718865155811c043f052fb9f1c51de662",binance:"8a0ee50d1f22f6651afcae7eb4253e52a3310b90af5daef78a8c4929a9bb99d4",uniswap:"c03dfee351b6fcc421b4494ea33b9d4b92a984f87aa76d1663bb28705e95034a",safepal:"0b415a746fb9ee99cce155c2ceca0c6f6061b1dbca2d722b3ba16381d0562150",rainbow:"1ae92b26df02f0abca6304df07debccd18262fdf5fe82daa81593582dac9a369",bybit:"15c8b91ade1a4e58f3ce4e7a0dd7f42b47db0c8df7e0d84f63eb39bcb96c4e0f",tokenpocket:"20459438007b75f4f4acb98bf29aa3b800550309646d375da5fd4aac6c2a2c66",ledger:"19177a98252e07ddfc9af2083ba8e07ef627cb6103467ffebb3f8f4205fd7927","timeless-x":"344d0e58b139eb1b6da0c29ea71d52a8eace8b57897c6098cb9b46012665c193",safe:"225affb176778569276e484e1b92637ad061b01e13a048b35a9d280c3b58970f",zerion:"ecc4036f814562b41a5268adc86270fba1365471402006302e70169465b7ac18",oneinch:"c286eebc742a537cd1d6818363e9dc53b21759a1e8e5d9b263d0c03ec7703576","crypto-com":"f2436c67184f158d1beda5df53298ee84abfc367581e4505134b5bcf5f46697d",imtoken:"ef333840daf915aafdc4a004525502d6d49d77bd9c65e0642dbaefb3c2893bef",kraken:"18450873727504ae9315a084fa7624b5297d2fe5880f0982979c17345a138277",ronin:"541d5dcd4ede02f3afaf75bf8e3e4c4f1fb09edb5fa6c4377ebf31c2785d9adf",robinhood:"8837dd9413b1d9b585ee937d27a816590248386d9dbf59f5cd3422dbbb65683e",exodus:"e9ff15be73584489ca4a66f64d32c4537711797e30b6660dbcb71ea72a42b1f4",argent:"bc949c5d968ae81310268bf9193f9c9fb7bb4e1283e1284af8f2bd4992535fd6",jupiter:"0ef262ca2a56b88d179c93a21383fee4e135bd7bc6680e5c2356ff8e38301037",solflare:"1ca0bdd4747578705b1939af023d120677c64fe6ca76add81fda36e350605e79",phantom:"a797aa35c0fadbfc1a53e7f675162ed5226968b44a19ee3d24385c64d1d3c393",coin98:"2a3c89040ac3b723a1972a33a125b1db11e258a6975d3a61252cd64e6ea5ea01","magic-eden":"8b830a2b724a9c3fbab63af6f55ed29c9dfa8a55e732dc88c80a196a2ba136c6",backpack:"2bd8c14e035c2d48f184aaa168559e86b0e3433228d3c4075900a221785019b0",frontier:"85db431492aa2e8672e93f4ea7acf10c88b97b867b0d373107af63dc4880f041",xverse:"2a87d74ae02e10bdd1f51f7ce6c4e1cc53cd5f2c0b6b5ad0d7b3007d2b13de7b",leather:"483afe1df1df63daf313109971ff3ef8356ddf1cc4e45877d205eee0b7893a13",haha:"719bd888109f5e8dd23419b20e749900ce4d2fc6858cf588395f19c82fd036b3","ambire-wallet":"2c81da3add65899baeac53758a07e652eea46dbb5195b8074772c62a77bbf568",bitpay:"b4678fefcc469583ed4ef58a5bd90ce86208b82803f3c45f2de3e0973d268835","blade-wallet":"a9104b630bac1929ad9ac2a73a17ed4beead1889341f307bff502f89b46c8501",brave:"163d2cf19babf05eb8962e9748f9ebe613ed52ebf9c8107c9a0f104bfcf161b3",coinstats:"bcaec16e531fb5f6dc690d7b70d570421e0209af9a0fe77c6419d516fe0098c2","kresus-superapp":"56bec983b47c8b6eb774890c1c8ae9d95334e10bdb126ab6c11dfaf56fb2b31c","plena-app":"9654c004e02e492c30904a820154e239886edbf4d66bc5d372060809ef4c9111",status:"af9a6dfff9e63977bbde28fb23518834f08b696fe8bff6dd6827acad1814c6be","tomo-wallet":"5e4a8cc31d062b78a7ad9e017135574809b01c4dbbf30e4dbb467ddd43025618",valora:"d01c7758d741b363e637a817a09bcf579feae4db9f5bb16f599fdd1f66e2f974","zengo-wallet":"9414d5a85c8f4eabc1b5b15ebe0cd399e1a2a9d35643ab0ad22a6e4a32f596f0"}},y=m.f.getApiUrl(),v=new g.f({baseUrl:y,clientId:null}),C=(0,s.s)({walletButtons:[],fetching:!1}),k={state:C,subscribeKey:(e,t)=>(0,p.T)(C,e,t),async fetchWalletButtons(){if(C.fetching)return;C.fetching=!0;let e=Object.values(w.WalletButtonsIds),{data:t}=await v.get({path:"/getWallets",params:{...u.f._getSdkProperties(),page:"1",entries:String(e.length),include:e?.join(",")}}),a=t.map(e=>e.image_id).filter(Boolean);await Promise.allSettled(a.map(e=>u.f._fetchWalletImage(e))),C.walletButtons=t}},j=(0,s.s)({ready:!1,pending:!1}),z={state:j,setReady(e){j.ready=e},setPending(e){j.pending=e},setError(e){j.error=e},setData(e){j.data=e}},$={getWalletButton(e){let t=w.WalletButtonsIds;if(e in t)return k.state.walletButtons.find(a=>a.id===t[e])},isWalletButtonReady:e=>!(e in w.WalletButtonsIds)||!!$.getWalletButton(e)};e.i(812207);var M=e.i(108285),N=e.i(654479);e.i(374576);var E=e.i(120119),W=e.i(56350);e.i(234051);var L=e.i(829389),S=e.i(436220);e.i(404041);var B=e.i(645975),A=M;e.i(852634),e.i(864380),e.i(383227),e.i(839009);var R=e.i(459088),P=e.i(162611);let O=P.m`
  @keyframes shake {
    0% {
      transform: translateX(0);
    }
    25% {
      transform: translateX(3px);
    }
    50% {
      transform: translateX(-3px);
    }
    75% {
      transform: translateX(3px);
    }
    100% {
      transform: translateX(0);
    }
  }

  :host > button {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    background-color: ${({tokens:e})=>e.theme.backgroundInvert};
    gap: ${({spacing:e})=>e[1]};
    border: none;
    transition: border-radius ${({durations:e})=>e.lg}
      ${({easings:e})=>e["ease-out-power-2"]};
    will-change: border-radius;
    color: ${({tokens:e})=>e.theme.textInvert};
  }

  :host > button > wui-text {
    text-transform: capitalize;
  }

  :host > button > wui-image {
    border-radius: ${({borderRadius:e})=>e[1]};
  }

  :host([data-error='true']) > button > wui-icon {
    color: ${({tokens:e})=>e.core.textError};
  }

  :host([data-error='true']) > button {
    animation: shake 250ms cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
  }

  /* -- Size states ----------------------------------------------------------- */
  :host > button[data-size='lg'] {
    padding-top: ${({spacing:e})=>e[4]};
    padding-bottom: ${({spacing:e})=>e[4]};
    padding-left: ${({spacing:e})=>e[5]};
    padding-right: ${({spacing:e})=>e[5]};
    border-radius: ${({borderRadius:e})=>e[4]};
    height: 52px;

    wui-image {
      height: 20px;
      width: 20px;
    }
  }

  :host > button[data-size='md'] {
    padding-top: ${({spacing:e})=>e[3]};
    padding-bottom: ${({spacing:e})=>e[3]};
    padding-left: ${({spacing:e})=>e[4]};
    padding-right: ${({spacing:e})=>e[4]};
    border-radius: ${({borderRadius:e})=>e[3]};
    height: 40px;

    wui-image {
      height: 16px;
      width: 16px;
    }
  }

  :host > button[data-size='sm'] {
    padding-top: ${({spacing:e})=>e[2]};
    padding-bottom: ${({spacing:e})=>e[2]};
    padding-left: ${({spacing:e})=>e[3]};
    padding-right: ${({spacing:e})=>e[3]};
    border-radius: ${({borderRadius:e})=>e[2]};
    height: 30px;

    wui-image {
      height: 12px;
      width: 12px;
    }
  }

  /* -- Hover & Active states ----------------------------------------------------------- */
  @media (hover: hover) {
    button:hover:enabled,
    button:active:enabled {
      border-radius: ${({borderRadius:e})=>e[16]};
    }
  }

  /* -- Disabled state --------------------------------------------------- */
  :host > button:disabled {
    cursor: default;
  }

  :host > button:disabled wui-image,
  :host > button:disabled wui-icon,
  :host > button:disabled wui-text {
    opacity: 0.5;
  }
`;var T=function(e,t,a,i){var n,r=arguments.length,s=r<3?t:null===i?i=Object.getOwnPropertyDescriptor(t,a):i;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,a,i);else for(var o=e.length-1;o>=0;o--)(n=e[o])&&(s=(r<3?n(s):r>3?n(t,a,s):n(t,a))||s);return r>3&&s&&Object.defineProperty(t,a,s),s};let I={lg:"lg-medium",md:"md-medium",sm:"sm-medium"},_={lg:"xl",md:"lg",sm:"md"},V=class extends A.f{constructor(){super(...arguments),this.imageSrc="",this.name="",this.size="md",this.walletConnect=!1,this.loading=!1,this.error=!1,this.disabled=!1}render(){return this.dataset.error=`${this.error}`,N.c`
      <button ?disabled=${this.disabled} data-size=${this.size} data-error=${this.error}>
        ${this.leftViewTemplate()} ${this.rightViewTemplate()}
      </button>
    `}leftViewTemplate(){return this.error?N.c`<wui-icon name="warningCircle" iconColor="inherit" size="md"></wui-icon>`:this.loading?N.c`<wui-loading-spinner size="lg" color="inherit"></wui-loading-spinner>`:this.imageSrc?N.c`<wui-image src=${this.imageSrc} alt=${(0,L.f)(this.name)}></wui-image>`:this.icon?N.c`<wui-icon
        size=${_[this.size]}
        color="inherit"
        name=${this.icon}
      ></wui-icon>`:null}rightViewTemplate(){return N.c`
      <wui-text variant=${I[this.size]} color="inherit"
        >${this.name||"Unknown"}
      </wui-text>
    `}};V.styles=[R.e,R.j,O],T([(0,E.f)()],V.prototype,"imageSrc",void 0),T([(0,E.f)()],V.prototype,"name",void 0),T([(0,E.f)()],V.prototype,"size",void 0),T([(0,E.f)({type:Boolean})],V.prototype,"walletConnect",void 0),T([(0,E.f)()],V.prototype,"icon",void 0),T([(0,E.f)({type:Boolean})],V.prototype,"loading",void 0),T([(0,E.f)({type:Boolean})],V.prototype,"error",void 0),T([(0,E.f)({type:Boolean})],V.prototype,"disabled",void 0),V=T([(0,B.f)("wui-wallet-button")],V);var q=function(e,t,a,i){var n,r=arguments.length,s=r<3?t:null===i?i=Object.getOwnPropertyDescriptor(t,a):i;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,a,i);else for(var o=e.length-1;o>=0;o--)(n=e[o])&&(s=(r<3?n(s):r>3?n(t,a,s):n(t,a))||s);return r>3&&s&&Object.defineProperty(t,a,s),s};let H=class extends M.f{constructor(){super(),this.unsubscribe=[],this.wallet="metamask",this.connectors=c.f.state.connectors,this.loading=!1,this.error=!1,this.ready=$.isWalletButtonReady(this.wallet),this.modalLoading=h.f.state.loading,this.unsubscribe.push(h.f.subscribeKey("loading",e=>this.modalLoading=e),c.f.subscribeKey("connectors",e=>this.connectors=e),k.subscribeKey("walletButtons",()=>{this.ready=$.isWalletButtonReady(this.wallet)}))}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}connectedCallback(){super.connectedCallback(),this.caipAddress=this.namespace?d.f.state.chains.get(this.namespace)?.accountState?.caipAddress:d.f.state.activeCaipAddress}firstUpdated(){$.isWalletButtonReady(this.wallet)||k.fetchWalletButtons(),this.namespace?this.unsubscribe.push(d.f.subscribeChainProp("accountState",e=>{this.caipAddress=e?.caipAddress},this.namespace)):this.unsubscribe.push(d.f.subscribeKey("activeCaipAddress",e=>this.caipAddress=e))}render(){let e=this.namespace||d.f.state.activeChain;if("email"===this.wallet)return this.emailTemplate();if(w.Socials.some(e=>e===this.wallet))return this.socialTemplate();let t=$.getWalletButton(this.wallet),a=t&&e?c.f.getConnector({id:t.id,namespace:e}):void 0;return a?this.externalTemplate(a):this.walletButtonTemplate()}walletButtonTemplate(){let e="walletConnect"===this.wallet,t=e?this.loading:this.loading||!this.ready,a=$.getWalletButton(this.wallet),i=S.f.getWalletImageById(a?.image_id),n="walletConnect"===this.wallet?"WalletConnect":a?.name;return N.c`
      <wui-wallet-button
        data-testid="apkt-wallet-button"
        name=${!this.ready&&!e||this.modalLoading?"Loading...":(0,L.f)(n)}
        @click=${async()=>{this.loading=!0,await f.f.connectWalletConnect({walletConnect:"walletConnect"===this.wallet,connector:this.connectors.find(e=>"walletConnect"===e.id),onOpen(e){h.f.open({view:e?"AllWallets":"ConnectingWalletConnect",data:e?void 0:{wallet:a}})},onConnect(){b.f.replace("Connect")}}).catch(()=>{}).finally(()=>this.loading=!1)}}
        .icon=${(0,L.f)("walletConnect"===this.wallet?"walletConnectInvert":void 0)}
        .imageSrc=${(0,L.f)(i)}
        ?disabled=${!!this.caipAddress||t||this.modalLoading}
        ?loading=${t||this.modalLoading}
      ></wui-wallet-button>
    `}externalTemplate(e){let t=$.getWalletButton(this.wallet),a=S.f.getWalletImageById(t?.image_id),i=S.f.getConnectorImage(e);return N.c`
      <wui-wallet-button
        data-testid="apkt-wallet-button-external"
        name=${this.modalLoading?"Loading...":(0,L.f)(e.name)}
        @click=${async()=>{this.loading=!0,this.error=!1,await f.f.connectExternal(e).catch(()=>this.error=!0).finally(()=>this.loading=!1)}}
        .imageSrc=${(0,L.f)(a??i)}
        ?disabled=${!!this.caipAddress||this.loading||this.modalLoading}
        ?loading=${this.loading||this.modalLoading}
        ?error=${this.error}
      ></wui-wallet-button>
    `}socialTemplate(){return N.c`<wui-wallet-button
      data-testid="apkt-wallet-button-social"
      name=${this.modalLoading?"Loading...":this.wallet}
      @click=${()=>(this.loading=!0,this.error=!1,f.f.connectSocial({social:this.wallet,namespace:this.namespace,onOpenFarcaster(){h.f.open({view:"ConnectingFarcaster"})},onConnect(){b.f.push("Connect")}}).catch(()=>this.error=!0).finally(()=>this.loading=!1))}
      .icon=${this.wallet}
      ?disabled=${!!this.caipAddress||this.loading||this.modalLoading}
      ?loading=${this.loading||this.modalLoading}
      ?error=${this.error}
    ></wui-wallet-button>`}emailTemplate(){return N.c`<wui-wallet-button
      data-testid="apkt-wallet-button-email"
      name=${this.modalLoading?"Loading...":"Email"}
      @click=${async()=>{this.loading=!0,this.error=!1,await f.f.connectEmail({namespace:this.namespace,onOpen(){h.f.open({view:"EmailLogin"})},onConnect(){b.f.push("Connect")}}).catch(()=>this.error=!0).finally(()=>this.loading=!1)}}
      .icon=${"mail"}
      .iconSize=${"lg"}
      ?disabled=${!!this.caipAddress||this.loading||this.modalLoading}
      ?loading=${this.loading||this.modalLoading}
      ?error=${this.error}
    ></wui-wallet-button>`}};q([(0,E.f)()],H.prototype,"wallet",void 0),q([(0,E.f)()],H.prototype,"namespace",void 0),q([(0,W.f)()],H.prototype,"connectors",void 0),q([(0,W.f)()],H.prototype,"caipAddress",void 0),q([(0,W.f)()],H.prototype,"loading",void 0),q([(0,W.f)()],H.prototype,"error",void 0),q([(0,W.f)()],H.prototype,"ready",void 0),q([(0,W.f)()],H.prototype,"modalLoading",void 0),(({react:e,tagName:t,elementClass:i,events:r,displayName:s})=>{let o=new Set(Object.keys(r??{}));return e.forwardRef((s,l)=>{let d=e.useRef(new Map),c=e.useRef(null),f={},h={};for(let[e,t]of Object.entries(s))a.has(e)?f["className"===e?"class":e]=t:o.has(e)||e in i.prototype?h[e]=t:f[e]=t;return e.useLayoutEffect(()=>{if(null===c.current)return;let e=new Map;for(let t in h)n(c.current,t,s[t],d.current.get(t),r),d.current.delete(t),e.set(t,s[t]);for(let[e,t]of d.current)n(c.current,e,void 0,t,r);d.current=e}),e.useLayoutEffect(()=>{c.current?.removeAttribute("defer-hydration")},[]),f.suppressHydrationWarning=!0,e.createElement(t,{...f,ref:e.useCallback(e=>{c.current=e,"function"==typeof l?l(e):null!==l&&(l.current=e)},[l])})}).displayName=s??i.name})({tagName:"appkit-wallet-button",elementClass:H=q([(0,B.f)("appkit-wallet-button")],H),react:t.default}),e.s(["f",0,function(e){let{connectors:a}=l(c.f.state),{pending:i,ready:n,error:r,data:s}=l(z.state),{namespace:o,onSuccess:p,onError:u}=e??{};(0,t.useEffect)(()=>{n||k.fetchWalletButtons().then(()=>{k.state.walletButtons.length&&z.setReady(!0)})},[n]),(0,t.useEffect)(()=>d.f.subscribeKey("activeCaipAddress",e=>{e&&(z.setError(void 0),z.setPending(!1))}),[]),(0,t.useEffect)(()=>k.subscribeKey("walletButtons",e=>{e.length&&z.setReady(!0)}),[]);let m=(0,t.useCallback)(e=>{z.setData(e),p?.(e)},[p]),g=(0,t.useCallback)(e=>{let t=e instanceof Error?e:Error("Something went wrong");z.setError(t),u?.(t)},[u]);return{data:s,error:r,isReady:n,isPending:i,isError:!!r,isSuccess:!!s,connect:(0,t.useCallback)(async e=>{try{if(z.setPending(!0),z.setError(void 0),e===w.Email)return void await f.f.connectEmail({namespace:o,onOpen(){h.f.open({view:"EmailLogin"})}}).then(m);if(w.Socials.some(t=>t===e))return void await f.f.connectSocial({social:e,namespace:o,onOpenFarcaster(){h.f.open({view:"ConnectingFarcaster"})},onConnect(){b.f.push("Connect")}}).then(m);let t=$.getWalletButton(e),i=t&&o?c.f.getConnector({id:t.id,namespace:o}):void 0;if(i)return void await f.f.connectExternal(i).then(m);await f.f.connectWalletConnect({walletConnect:"walletConnect"===e,connector:a.find(e=>"walletConnect"===e.id),onOpen(e){h.f.open({view:e?"AllWallets":"ConnectingWalletConnect",data:e?void 0:{wallet:t}})},onConnect(){b.f.replace("Connect")}}).then(m)}catch(e){g(e)}finally{z.setPending(!1)}},[o,a,m,g])}}],976249)},456420,e=>{"use strict";var t=e.i(271645),a=e.i(505014);e.s(["f",0,function(e,i=[],n=[]){let r,s="string"==typeof e?function(e,t,a=[]){if(null==t)throw Error("[lucide]: iconNode is required when icon name is used");return{name:(e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase(),size:24,node:t,...a.length>0?{aliases:a}:{}}}(e,i,n):e,o=(0,t.forwardRef)(({className:e,...i},n)=>(0,t.createElement)(a.default,{ref:n,icon:s,className:e,...i}));return s.name&&(o.displayName=(r=(e=>{let t="",a=!1;for(let i of e){if("-"===i||"_"===i||i<=" "){a=t.length>0;continue}0===t.length?t+=i.toLowerCase():t+=a?i.toUpperCase():i,a=!1}return t})(s.name)).charAt(0).toUpperCase()+r.slice(1)),o}],456420)},768877,e=>{"use strict";var t=e.i(456420);let a={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]};a.node;let i=(0,t.f)(a);e.s(["f",0,i],768877)},482022,e=>{"use strict";var t=e.i(456420);let a={name:"external-link",size:24,node:[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]};a.node;let i=(0,t.f)(a);e.s(["f",0,i],482022)},632781,e=>{"use strict";var t=e.i(456420);let a={name:"loader-circle",size:24,node:[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],aliases:["loader-2"]};a.node;let i=(0,t.f)(a);e.s(["f",0,i],632781)},367784,e=>{"use strict";var t=e.i(456420);let a={name:"log-out",size:24,node:[["path",{d:"m16 17 5-5-5-5",key:"1bji2h"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}]]};a.node;let i=(0,t.f)(a);e.s(["f",0,i],367784)},96315,e=>{"use strict";var t=e.i(456420);let a={name:"mail",size:24,node:[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]]};a.node;let i=(0,t.f)(a);e.s(["f",0,i],96315)},281673,e=>{"use strict";var t=e.i(456420);let a={name:"qr-code",size:24,node:[["rect",{width:"5",height:"5",x:"3",y:"3",rx:"1",key:"1tu5fj"}],["rect",{width:"5",height:"5",x:"16",y:"3",rx:"1",key:"1v8r4q"}],["rect",{width:"5",height:"5",x:"3",y:"16",rx:"1",key:"1x03jg"}],["path",{d:"M21 16h-3a2 2 0 0 0-2 2v3",key:"177gqh"}],["path",{d:"M21 21v.01",key:"ents32"}],["path",{d:"M12 7v3a2 2 0 0 1-2 2H7",key:"8crl2c"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M12 3h.01",key:"n36tog"}],["path",{d:"M12 16v.01",key:"133mhm"}],["path",{d:"M16 12h1",key:"1slzba"}],["path",{d:"M21 12v.01",key:"1lwtk9"}],["path",{d:"M12 21v-1",key:"1880an"}]]};a.node;let i=(0,t.f)(a);e.s(["f",0,i],281673)},864155,e=>{"use strict";var t=e.i(456420);let a={name:"triangle-exclamation-point",size:24,node:[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],aliases:["alert-triangle","triangle-alert"]};a.node;let i=(0,t.f)(a);e.s(["f",0,i],864155)},270904,e=>{"use strict";var t=e.i(456420);let a={name:"wallet",size:24,node:[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",key:"18etb6"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",key:"xoc0q4"}]]};a.node;let i=(0,t.f)(a);e.s(["f",0,i],270904)}]);