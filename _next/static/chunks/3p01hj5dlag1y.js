(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,707876,e=>{"use strict";e.i(812207);var t=e.i(108285),i=e.i(654479);e.i(374576);var o=e.i(56350);e.i(234051);var r=e.i(829389),s=e.i(436220),a=e.i(960398),n=e.i(227302),c=e.i(221728),l=e.i(811424),d=e.i(639403),u=e.i(564126);e.i(404041);var h=e.i(112699),p=e.i(645975),f=t,w=e.i(120119);e.i(852634),e.i(864380),e.i(839009),e.i(73944);var g=e.i(459088),m=e.i(162611);let b=m.m`
  button {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ${({spacing:e})=>e[4]};
    background-color: ${({tokens:e})=>e.theme.foregroundPrimary};
    border-radius: ${({borderRadius:e})=>e[3]};
    border: none;
    padding: ${({spacing:e})=>e[3]};
    transition: background-color ${({durations:e})=>e.lg}
      ${({easings:e})=>e["ease-out-power-2"]};
    will-change: background-color;
  }

  /* -- Hover & Active states ----------------------------------------------------------- */
  button:hover:enabled,
  button:active:enabled {
    background-color: ${({tokens:e})=>e.theme.foregroundSecondary};
  }

  wui-text {
    flex: 1;
    color: ${({tokens:e})=>e.theme.textSecondary};
  }

  wui-flex {
    width: auto;
    display: flex;
    align-items: center;
    gap: ${({spacing:e})=>e["01"]};
  }

  wui-icon {
    color: ${({tokens:e})=>e.theme.iconDefault};
  }

  .network-icon {
    position: relative;
    width: 20px;
    height: 20px;
    border-radius: ${({borderRadius:e})=>e[4]};
    overflow: hidden;
    margin-left: -8px;
  }

  .network-icon:first-child {
    margin-left: 0px;
  }

  .network-icon:after {
    position: absolute;
    inset: 0;
    content: '';
    display: block;
    height: 100%;
    width: 100%;
    border-radius: ${({borderRadius:e})=>e[4]};
    box-shadow: inset 0 0 0 1px ${({tokens:e})=>e.core.glass010};
  }
`;var v=function(e,t,i,o){var r,s=arguments.length,a=s<3?t:null===o?o=Object.getOwnPropertyDescriptor(t,i):o;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,i,o);else for(var n=e.length-1;n>=0;n--)(r=e[n])&&(a=(s<3?r(a):s>3?r(t,i,a):r(t,i))||a);return s>3&&a&&Object.defineProperty(t,i,a),a};let y=class extends f.f{constructor(){super(...arguments),this.networkImages=[""],this.text=""}render(){return i.c`
      <button>
        <wui-text variant="md-regular" color="inherit">${this.text}</wui-text>
        <wui-flex>
          ${this.networksTemplate()}
          <wui-icon name="chevronRight" size="sm" color="inherit"></wui-icon>
        </wui-flex>
      </button>
    `}networksTemplate(){let e=this.networkImages.slice(0,5);return i.c` <wui-flex class="networks">
      ${e?.map(e=>i.c` <wui-flex class="network-icon"> <wui-image src=${e}></wui-image> </wui-flex>`)}
    </wui-flex>`}};y.styles=[g.e,g.j,b],v([(0,w.f)({type:Array})],y.prototype,"networkImages",void 0),v([(0,w.f)()],y.prototype,"text",void 0),y=v([(0,p.f)("wui-compatible-network")],y),e.i(62238),e.i(732965),e.i(249536);var x=e.i(979484);let k=m.m`
  wui-compatible-network {
    margin-top: ${({spacing:e})=>e["4"]};
    width: 100%;
  }

  wui-qr-code {
    width: unset !important;
    height: unset !important;
  }

  wui-icon {
    align-items: normal;
  }
`;var $=function(e,t,i,o){var r,s=arguments.length,a=s<3?t:null===o?o=Object.getOwnPropertyDescriptor(t,i):o;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,i,o);else for(var n=e.length-1;n>=0;n--)(r=e[n])&&(a=(s<3?r(a):s>3?r(t,i,a):r(t,i))||a);return s>3&&a&&Object.defineProperty(t,i,a),a};let C=class extends t.f{constructor(){super(),this.unsubscribe=[],this.address=a.f.getAccountData()?.address,this.profileName=a.f.getAccountData()?.profileName,this.network=a.f.state.activeCaipNetwork,this.unsubscribe.push(a.f.subscribeChainProp("accountState",e=>{e?(this.address=e.address,this.profileName=e.profileName):l.f.showError("Account not found")}),a.f.subscribeKey("activeCaipNetwork",e=>{e?.id&&(this.network=e)}))}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}render(){if(!this.address)throw Error("w3m-wallet-receive-view: No account provided");let e=s.f.getNetworkImage(this.network);return i.c` <wui-flex
      flexDirection="column"
      .padding=${["0","4","4","4"]}
      alignItems="center"
    >
      <wui-chip-button
        data-testid="receive-address-copy-button"
        @click=${this.onCopyClick.bind(this)}
        text=${h.f.getTruncateString({string:this.profileName||this.address||"",charsStart:this.profileName?18:4,charsEnd:4*!this.profileName,truncate:this.profileName?"end":"middle"})}
        icon="copy"
        size="sm"
        imageSrc=${e||""}
        variant="gray"
      ></wui-chip-button>
      <wui-flex
        flexDirection="column"
        .padding=${["4","0","0","0"]}
        alignItems="center"
        gap="4"
      >
        <wui-qr-code
          size=${232}
          theme=${d.f.state.themeMode}
          uri=${this.address}
          ?arenaClear=${!0}
          color=${(0,r.f)(d.f.state.themeVariables["--apkt-qr-color"]??d.f.state.themeVariables["--w3m-qr-color"])}
          data-testid="wui-qr-code"
        ></wui-qr-code>
        <wui-text variant="lg-regular" color="primary" align="center">
          Copy your address or scan this QR code
        </wui-text>
        <wui-button @click=${this.onCopyClick.bind(this)} size="sm" variant="neutral-secondary">
          <wui-icon slot="iconLeft" size="sm" color="inherit" name="copy"></wui-icon>
          <wui-text variant="md-regular" color="inherit">Copy address</wui-text>
        </wui-button>
      </wui-flex>
      ${this.networkTemplate()}
    </wui-flex>`}networkTemplate(){let e=a.f.getAllRequestedCaipNetworks(),t=a.f.checkIfSmartAccountEnabled(),o=a.f.state.activeCaipNetwork,r=e.filter(e=>e?.chainNamespace===o?.chainNamespace);if((0,u.P)(o?.chainNamespace)===x.P.ACCOUNT_TYPES.SMART_ACCOUNT&&t)return o?i.c`<wui-compatible-network
        @click=${this.onReceiveClick.bind(this)}
        text="Only receive assets on this network"
        .networkImages=${[s.f.getNetworkImage(o)??""]}
      ></wui-compatible-network>`:null;let n=(r?.filter(e=>e?.assets?.imageId)?.slice(0,5)).map(s.f.getNetworkImage).filter(Boolean);return i.c`<wui-compatible-network
      @click=${this.onReceiveClick.bind(this)}
      text="Only receive assets on these networks"
      .networkImages=${n}
    ></wui-compatible-network>`}onReceiveClick(){c.f.push("WalletCompatibleNetworks")}onCopyClick(){try{this.address&&(n.f.copyToClopboard(this.address),l.f.showSuccess("Address copied"))}catch{l.f.showError("Failed to copy")}}};C.styles=k,$([(0,o.f)()],C.prototype,"address",void 0),$([(0,o.f)()],C.prototype,"profileName",void 0),$([(0,o.f)()],C.prototype,"network",void 0),C=$([(0,p.f)("w3m-wallet-receive-view")],C),e.s(["W3mWalletReceiveView",0,C],847751),e.i(847751),e.s(["W3mWalletReceiveView",0,C],707876)},864380,e=>{"use strict";e.i(812207);var t=e.i(108285),i=e.i(654479);e.i(374576);var o=e.i(120119);e.i(234051);var r=e.i(829389),s=e.i(459088),a=e.i(645975),n=e.i(162611);let c=n.m`
  :host {
    display: block;
    width: var(--local-width);
    height: var(--local-height);
  }

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center center;
    border-radius: inherit;
    user-select: none;
    user-drag: none;
    -webkit-user-drag: none;
    -khtml-user-drag: none;
    -moz-user-drag: none;
    -o-user-drag: none;
  }

  :host([data-boxed='true']) {
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: ${({tokens:e})=>e.theme.foregroundPrimary};
    border-radius: ${({borderRadius:e})=>e[2]};
  }

  :host([data-boxed='true']) img {
    width: 20px;
    height: 20px;
    border-radius: ${({borderRadius:e})=>e[16]};
  }

  :host([data-full='true']) img {
    width: 100%;
    height: 100%;
  }

  :host([data-boxed='true']) wui-icon {
    width: 20px;
    height: 20px;
  }

  :host([data-icon='error']) {
    background-color: ${({tokens:e})=>e.core.backgroundError};
  }

  :host([data-rounded='true']) {
    border-radius: ${({borderRadius:e})=>e[16]};
  }
`;var l=function(e,t,i,o){var r,s=arguments.length,a=s<3?t:null===o?o=Object.getOwnPropertyDescriptor(t,i):o;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,i,o);else for(var n=e.length-1;n>=0;n--)(r=e[n])&&(a=(s<3?r(a):s>3?r(t,i,a):r(t,i))||a);return s>3&&a&&Object.defineProperty(t,i,a),a};let d=class extends t.f{constructor(){super(...arguments),this.src="./path/to/image.jpg",this.alt="Image",this.size=void 0,this.boxed=!1,this.rounded=!1,this.fullSize=!1}render(){let e={inherit:"inherit",xxs:"2",xs:"3",sm:"4",md:"4",mdl:"5",lg:"5",xl:"6",xxl:"7","3xl":"8","4xl":"9","5xl":"10"};return(this.style.cssText=`
      --local-width: ${this.size?`var(--apkt-spacing-${e[this.size]});`:"100%"};
      --local-height: ${this.size?`var(--apkt-spacing-${e[this.size]});`:"100%"};
      `,this.dataset.boxed=this.boxed?"true":"false",this.dataset.rounded=this.rounded?"true":"false",this.dataset.full=this.fullSize?"true":"false",this.dataset.icon=this.iconColor||"inherit",this.icon)?i.c`<wui-icon
        color=${this.iconColor||"inherit"}
        name=${this.icon}
        size="lg"
      ></wui-icon> `:this.logo?i.c`<wui-icon size="lg" color="inherit" name=${this.logo}></wui-icon> `:i.c`<img src=${(0,r.f)(this.src)} alt=${this.alt} @error=${this.handleImageError} />`}handleImageError(){this.dispatchEvent(new CustomEvent("onLoadError",{bubbles:!0,composed:!0}))}};d.styles=[s.e,c],l([(0,o.f)()],d.prototype,"src",void 0),l([(0,o.f)()],d.prototype,"logo",void 0),l([(0,o.f)()],d.prototype,"icon",void 0),l([(0,o.f)()],d.prototype,"iconColor",void 0),l([(0,o.f)()],d.prototype,"alt",void 0),l([(0,o.f)()],d.prototype,"size",void 0),l([(0,o.f)({type:Boolean})],d.prototype,"boxed",void 0),l([(0,o.f)({type:Boolean})],d.prototype,"rounded",void 0),l([(0,o.f)({type:Boolean})],d.prototype,"fullSize",void 0),d=l([(0,a.f)("wui-image")],d),e.s([],864380)}]);