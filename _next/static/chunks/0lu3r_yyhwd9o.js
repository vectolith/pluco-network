(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,47755,e=>{"use strict";var t=e.i(365801),o=e.i(742710),i=e.i(675457),a=e.i(401564),n=e.i(979484),r=e.i(518887),s=e.i(564126),c=e.i(360334),l=e.i(227302),d=e.i(664717);let u={getGasPriceInEther:(e,t)=>Number(t*e)/1e18,getGasPriceInUSD(e,t,o){let a=u.getGasPriceInEther(t,o);return i.f.bigNumber(e).times(a).toNumber()},getPriceImpact({sourceTokenAmount:e,sourceTokenPriceInUSD:t,toTokenPriceInUSD:o,toTokenAmount:a}){let n=i.f.bigNumber(e).times(t),r=i.f.bigNumber(a).times(o);return n.minus(r).div(n).times(100).toNumber()},getMaxSlippage(e,t){let o=i.f.bigNumber(e).div(100);return i.f.multiply(t,o).toNumber()},getProviderFee:(e,t=.0085)=>i.f.bigNumber(e).times(t).toString(),isInsufficientNetworkTokenForGas:(e,t)=>!!i.f.bigNumber(e).eq(0)||i.f.bigNumber(i.f.bigNumber(t||"0")).gt(e),isInsufficientSourceTokenForSwap(e,t,o){let a=o?.find(e=>e.address===t)?.quantity?.numeric;return i.f.bigNumber(a||"0").lt(e)}};var p=e.i(592279),m=e.i(851887),g=e.i(24742),f=e.i(960398),T=e.i(971080),k=e.i(149454),h=e.i(653157),w=e.i(221728),v=e.i(811424);let b={initializing:!1,initialized:!1,loadingPrices:!1,loadingQuote:!1,loadingApprovalTransaction:!1,loadingBuildTransaction:!1,loadingTransaction:!1,switchingTokens:!1,fetchError:!1,approvalTransaction:void 0,swapTransaction:void 0,transactionError:void 0,sourceToken:void 0,sourceTokenAmount:"",sourceTokenPriceInUSD:0,toToken:void 0,toTokenAmount:"",toTokenPriceInUSD:0,networkPrice:"0",networkBalanceInUSD:"0",networkTokenSymbol:"",inputError:void 0,slippage:c.W.CONVERT_SLIPPAGE_TOLERANCE,tokens:void 0,popularTokens:void 0,suggestedTokens:void 0,foundTokens:void 0,myTokensWithBalance:void 0,tokensPriceMap:{},gasFee:"0",gasPriceInUSD:0,priceImpact:void 0,maxSlippage:void 0,providerFee:void 0},y=(0,t.s)({...b}),S={state:y,subscribe:e=>(0,t.i)(y,()=>e(y)),subscribeKey:(e,t)=>(0,o.T)(y,e,t),getParams(){let e=f.f.state.activeChain,t=f.f.getAccountData(e)?.caipAddress??f.f.state.activeCaipAddress,o=l.f.getPlainAddress(t),n=(0,s.f)(),r=k.f.getConnectorId(f.f.state.activeChain);if(!o)throw Error("No address found to swap the tokens from.");let c=!y.toToken?.address||!y.toToken?.decimals,d=!y.sourceToken?.address||!y.sourceToken?.decimals||!i.f.bigNumber(y.sourceTokenAmount).gt(0),u=!y.sourceTokenAmount;return{networkAddress:n,fromAddress:o,fromCaipAddress:t,sourceTokenAddress:y.sourceToken?.address,toTokenAddress:y.toToken?.address,toTokenAmount:y.toTokenAmount,toTokenDecimals:y.toToken?.decimals,sourceTokenAmount:y.sourceTokenAmount,sourceTokenDecimals:y.sourceToken?.decimals,invalidToToken:c,invalidSourceToken:d,invalidSourceTokenAmount:u,availableToSwap:t&&!c&&!d&&!u,isAuthConnector:r===a.f.CONNECTOR_ID.AUTH}},async setSourceToken(e){if(!e){y.sourceToken=e,y.sourceTokenAmount="",y.sourceTokenPriceInUSD=0;return}y.sourceToken=e,await A.setTokenPrice(e.address,"sourceToken")},setSourceTokenAmount(e){y.sourceTokenAmount=e},async setToToken(e){if(!e){y.toToken=e,y.toTokenAmount="",y.toTokenPriceInUSD=0;return}y.toToken=e,await A.setTokenPrice(e.address,"toToken")},setToTokenAmount(e){y.toTokenAmount=e?i.f.toFixed(e,6):""},async setTokenPrice(e,t){let o=y.tokensPriceMap[e]||0;o||(y.loadingPrices=!0,o=await A.getAddressPrice(e)),"sourceToken"===t?y.sourceTokenPriceInUSD=o:"toToken"===t&&(y.toTokenPriceInUSD=o),y.loadingPrices&&(y.loadingPrices=!1),A.getParams().availableToSwap&&!y.switchingTokens&&A.swapTokens()},async switchTokens(){if(!y.initializing&&y.initialized&&!y.switchingTokens){y.switchingTokens=!0;try{let e=y.toToken?{...y.toToken}:void 0,t=y.sourceToken?{...y.sourceToken}:void 0,o=e&&""===y.toTokenAmount?"1":y.toTokenAmount;A.setSourceTokenAmount(o),A.setToTokenAmount(""),await A.setSourceToken(e),await A.setToToken(t),y.switchingTokens=!1,A.swapTokens()}catch(e){throw y.switchingTokens=!1,e}}},resetState(){y.myTokensWithBalance=b.myTokensWithBalance,y.tokensPriceMap=b.tokensPriceMap,y.initialized=b.initialized,y.initializing=b.initializing,y.switchingTokens=b.switchingTokens,y.sourceToken=b.sourceToken,y.sourceTokenAmount=b.sourceTokenAmount,y.sourceTokenPriceInUSD=b.sourceTokenPriceInUSD,y.toToken=b.toToken,y.toTokenAmount=b.toTokenAmount,y.toTokenPriceInUSD=b.toTokenPriceInUSD,y.networkPrice=b.networkPrice,y.networkTokenSymbol=b.networkTokenSymbol,y.networkBalanceInUSD=b.networkBalanceInUSD,y.inputError=b.inputError},resetValues(){let{networkAddress:e}=A.getParams(),t=y.tokens?.find(t=>t.address===e);A.setSourceToken(t),A.setToToken(void 0)},getApprovalLoadingState:()=>y.loadingApprovalTransaction,clearError(){y.transactionError=void 0},async initializeState(){if(!y.initializing){if(y.initializing=!0,!y.initialized)try{await A.fetchTokens(),y.initialized=!0}catch(e){y.initialized=!1,v.f.showError("Failed to initialize swap"),w.f.goBack()}y.initializing=!1}},async fetchTokens(){let{networkAddress:e}=A.getParams();await A.getNetworkTokenPrice(),await A.getMyTokensWithBalance();let t=y.myTokensWithBalance?.find(t=>t.address===e);t&&(y.networkTokenSymbol=t.symbol,A.setSourceToken(t),A.setSourceTokenAmount("0"))},async getTokenList(){let e=f.f.state.activeCaipNetwork?.caipNetworkId;if(y.caipNetworkId!==e||!y.tokens)try{y.tokensLoading=!0;let t=await d.f.getTokenList(e);y.tokens=t,y.caipNetworkId=e,y.popularTokens=t.sort((e,t)=>e.symbol<t.symbol?-1:+(e.symbol>t.symbol));let o=(e&&c.W.SUGGESTED_TOKENS_BY_CHAIN?.[e]||[]).map(e=>t.find(t=>t.symbol===e)).filter(e=>!!e),i=(c.W.SWAP_SUGGESTED_TOKENS||[]).map(e=>t.find(t=>t.symbol===e)).filter(e=>!!e).filter(e=>!o.some(t=>t.address===e.address));y.suggestedTokens=[...o,...i]}catch(e){y.tokens=[],y.popularTokens=[],y.suggestedTokens=[]}finally{y.tokensLoading=!1}},async getAddressPrice(e){let t=y.tokensPriceMap[e];if(t)return t;let o=await g.f.fetchTokenPrice({addresses:[e]}),i=o?.fungibles||[],a=[...y.tokens||[],...y.myTokensWithBalance||[]],n=a?.find(t=>t.address===e)?.symbol,r=parseFloat((i.find(e=>e.symbol.toLowerCase()===n?.toLowerCase())?.price||0).toString());return y.tokensPriceMap[e]=r,r},async getNetworkTokenPrice(){let{networkAddress:e}=A.getParams(),t=await g.f.fetchTokenPrice({addresses:[e]}).catch(()=>(v.f.showError("Failed to fetch network token price"),{fungibles:[]})),o=t.fungibles?.[0],i=o?.price.toString()||"0";y.tokensPriceMap[e]=parseFloat(i),y.networkTokenSymbol=o?.symbol||"",y.networkPrice=i},async getMyTokensWithBalance(e){let t=await r.f.getMyTokensWithBalance({forceUpdate:e,caipNetwork:f.f.state.activeCaipNetwork,address:f.f.getAccountData()?.address}),o=d.f.mapBalancesToSwapTokens(t);o&&(await A.getInitialGasPrice(),A.setBalances(o))},setBalances(e){let{networkAddress:t}=A.getParams(),o=f.f.state.activeCaipNetwork;if(!o)return;let a=e.find(e=>e.address===t);e.forEach(e=>{y.tokensPriceMap[e.address]=e.price||0}),y.myTokensWithBalance=e.filter(e=>e.address.startsWith(o.caipNetworkId)),y.networkBalanceInUSD=a?i.f.multiply(a.quantity.numeric,a.price).toString():"0"},async getInitialGasPrice(){let e=await d.f.fetchGasPrice();if(!e)return{gasPrice:null,gasPriceInUSD:null};switch(f.f.state?.activeCaipNetwork?.chainNamespace){case a.f.CHAIN.SOLANA:return y.gasFee=e.standard??"0",y.gasPriceInUSD=i.f.multiply(e.standard,y.networkPrice).div(1e9).toNumber(),{gasPrice:BigInt(y.gasFee),gasPriceInUSD:Number(y.gasPriceInUSD)};case a.f.CHAIN.EVM:default:let t=e.standard??"0",o=BigInt(t),n=BigInt(15e4),r=u.getGasPriceInUSD(y.networkPrice,n,o);return y.gasFee=t,y.gasPriceInUSD=r,{gasPrice:o,gasPriceInUSD:r}}},async swapTokens(){let e=f.f.getAccountData()?.address,t=y.sourceToken,o=y.toToken,a=i.f.bigNumber(y.sourceTokenAmount).gt(0);if(a||A.setToTokenAmount(""),!o||!t||y.loadingPrices||!a||!e)return;y.loadingQuote=!0;let n=i.f.bigNumber(y.sourceTokenAmount).times(10**t.decimals).round(0).toFixed(0);try{let a=await g.f.fetchSwapQuote({userAddress:e,from:t.address,to:o.address,gasPrice:y.gasFee,amount:n.toString()});y.loadingQuote=!1;let r=a?.quotes?.[0]?.toAmount;if(!r)return void m.f.open({displayMessage:"Incorrect amount",debugMessage:"Please enter a valid amount"},"error");let s=i.f.bigNumber(r).div(10**o.decimals).toString();A.setToTokenAmount(s),A.hasInsufficientToken(y.sourceTokenAmount,t.address)?y.inputError="Insufficient balance":(y.inputError=void 0,A.setTransactionDetails())}catch(t){let e=await d.f.handleSwapError(t);y.loadingQuote=!1,y.inputError=e||"Insufficient balance"}},async getTransaction(){let{fromCaipAddress:e,availableToSwap:t}=A.getParams(),o=y.sourceToken,i=y.toToken;if(e&&t&&o&&i&&!y.loadingQuote)try{let t;return y.loadingBuildTransaction=!0,t=await d.f.fetchSwapAllowance({userAddress:e,tokenAddress:o.address,sourceTokenAmount:y.sourceTokenAmount,sourceTokenDecimals:o.decimals})?await A.createSwapTransaction():await A.createAllowanceTransaction(),y.loadingBuildTransaction=!1,y.fetchError=!1,t}catch(e){w.f.goBack(),v.f.showError("Failed to check allowance"),y.loadingBuildTransaction=!1,y.approvalTransaction=void 0,y.swapTransaction=void 0,y.fetchError=!0;return}},async createAllowanceTransaction(){let{fromCaipAddress:e,sourceTokenAddress:t,toTokenAddress:o}=A.getParams();if(e&&o){if(!t)throw Error("createAllowanceTransaction - No source token address found.");try{let i=await g.f.generateApproveCalldata({from:t,to:o,userAddress:e}),a=l.f.getPlainAddress(i.tx.from);if(!a)throw Error("SwapController:createAllowanceTransaction - address is required");let n={data:i.tx.data,to:a,gasPrice:BigInt(i.tx.eip155.gasPrice),value:BigInt(i.tx.value),toAmount:y.toTokenAmount};return y.swapTransaction=void 0,y.approvalTransaction={data:n.data,to:n.to,gasPrice:n.gasPrice,value:n.value,toAmount:n.toAmount},{data:n.data,to:n.to,gasPrice:n.gasPrice,value:n.value,toAmount:n.toAmount}}catch(e){w.f.goBack(),v.f.showError("Failed to create approval transaction"),y.approvalTransaction=void 0,y.swapTransaction=void 0,y.fetchError=!0;return}}},async createSwapTransaction(){let{networkAddress:e,fromCaipAddress:t,sourceTokenAmount:o}=A.getParams(),i=y.sourceToken,a=y.toToken;if(!t||!o||!i||!a)return;let n=T.f.parseUnits(o,i.decimals)?.toString();try{let o=i.address===e,r=await g.f.generateSwapCalldata({userAddress:t,from:i.address,to:a.address,amount:n,disableEstimate:!0}),s=BigInt(r.tx.eip155.gas),c=BigInt(r.tx.eip155.gasPrice);if(o&&n){let o=y.myTokensWithBalance?.find(t=>t.address===e);if(o){let e=parseInt(o.quantity.decimals,10),l=T.f.parseUnits(o.quantity.numeric,e)??0n,d=s*c;if(BigInt(n)+d>l){let e=l>d?l-d:0n;e>0n&&(r=await g.f.generateSwapCalldata({userAddress:t,from:i.address,to:a.address,amount:e.toString(),disableEstimate:!0}),n=e.toString(),s=BigInt(r.tx.eip155.gas),c=BigInt(r.tx.eip155.gasPrice))}}}let d=l.f.getPlainAddress(r.tx.to);if(!d)throw Error("SwapController:createSwapTransaction - address is required");let p={data:r.tx.data,to:d,gas:s,gasPrice:c,value:o?BigInt(n??"0"):BigInt("0"),toAmount:y.toTokenAmount};return y.gasPriceInUSD=u.getGasPriceInUSD(y.networkPrice,s,c),y.approvalTransaction=void 0,y.swapTransaction=p,p}catch(e){w.f.goBack(),v.f.showError("Failed to create transaction"),y.approvalTransaction=void 0,y.swapTransaction=void 0,y.fetchError=!0;return}},onEmbeddedWalletApprovalSuccess(){v.f.showLoading("Approve limit increase in your wallet"),w.f.replace("SwapPreview")},async sendTransactionForApproval(e){let{fromAddress:t,isAuthConnector:o}=A.getParams();y.loadingApprovalTransaction=!0,o?w.f.pushTransactionStack({onSuccess:A.onEmbeddedWalletApprovalSuccess}):v.f.showLoading("Approve limit increase in your wallet");try{await T.f.sendTransaction({address:t,to:e.to,data:e.data,value:e.value,chainNamespace:a.f.CHAIN.EVM}),await A.swapTokens(),await A.getTransaction(),y.approvalTransaction=void 0,y.loadingApprovalTransaction=!1}catch(e){y.transactionError=e?.displayMessage,y.loadingApprovalTransaction=!1,v.f.showError(e?.displayMessage||"Transaction error"),h.f.sendEvent({type:"track",event:"SWAP_APPROVAL_ERROR",properties:{message:e?.displayMessage||e?.message||"Unknown",network:f.f.state.activeCaipNetwork?.caipNetworkId||"",swapFromToken:A.state.sourceToken?.symbol||"",swapToToken:A.state.toToken?.symbol||"",swapFromAmount:A.state.sourceTokenAmount||"",swapToAmount:A.state.toTokenAmount||"",isSmartAccount:(0,s.P)(a.f.CHAIN.EVM)===n.P.ACCOUNT_TYPES.SMART_ACCOUNT}})}},async sendTransactionForSwap(e){if(!e)return;let{fromAddress:t,toTokenAmount:o,isAuthConnector:r}=A.getParams();y.loadingTransaction=!0;let c=`Swapping ${y.sourceToken?.symbol} to ${i.f.formatNumberToLocalString(o,3)} ${y.toToken?.symbol}`,l=`Swapped ${y.sourceToken?.symbol} to ${i.f.formatNumberToLocalString(o,3)} ${y.toToken?.symbol}`;r?w.f.pushTransactionStack({onSuccess(){w.f.replace("Account"),v.f.showLoading(c),S.resetState()}}):v.f.showLoading("Confirm transaction in your wallet");try{let o=[y.sourceToken?.address,y.toToken?.address].join(","),i=await T.f.sendTransaction({address:t,to:e.to,data:e.data,value:e.value,chainNamespace:a.f.CHAIN.EVM});return y.loadingTransaction=!1,v.f.showSuccess(l),h.f.sendEvent({type:"track",event:"SWAP_SUCCESS",properties:{network:f.f.state.activeCaipNetwork?.caipNetworkId||"",swapFromToken:A.state.sourceToken?.symbol||"",swapToToken:A.state.toToken?.symbol||"",swapFromAmount:A.state.sourceTokenAmount||"",swapToAmount:A.state.toTokenAmount||"",isSmartAccount:(0,s.P)(a.f.CHAIN.EVM)===n.P.ACCOUNT_TYPES.SMART_ACCOUNT}}),S.resetState(),r||w.f.replace("Account"),S.getMyTokensWithBalance(o),i}catch(e){y.transactionError=e?.displayMessage,y.loadingTransaction=!1,v.f.showError(e?.displayMessage||"Transaction error"),h.f.sendEvent({type:"track",event:"SWAP_ERROR",properties:{message:e?.displayMessage||e?.message||"Unknown",network:f.f.state.activeCaipNetwork?.caipNetworkId||"",swapFromToken:A.state.sourceToken?.symbol||"",swapToToken:A.state.toToken?.symbol||"",swapFromAmount:A.state.sourceTokenAmount||"",swapToAmount:A.state.toTokenAmount||"",isSmartAccount:(0,s.P)(a.f.CHAIN.EVM)===n.P.ACCOUNT_TYPES.SMART_ACCOUNT}});return}},hasInsufficientToken:(e,t)=>u.isInsufficientSourceTokenForSwap(e,t,y.myTokensWithBalance),setTransactionDetails(){let{toTokenAddress:e,toTokenDecimals:t}=A.getParams();e&&t&&(y.gasPriceInUSD=u.getGasPriceInUSD(y.networkPrice,BigInt(y.gasFee),BigInt(15e4)),y.priceImpact=u.getPriceImpact({sourceTokenAmount:y.sourceTokenAmount,sourceTokenPriceInUSD:y.sourceTokenPriceInUSD,toTokenPriceInUSD:y.toTokenPriceInUSD,toTokenAmount:y.toTokenAmount}),y.maxSlippage=u.getMaxSlippage(y.slippage,y.toTokenAmount),y.providerFee=u.getProviderFee(y.sourceTokenAmount))}},A=(0,p.O)(S);e.s(["f",0,A],47755)},538822,e=>{"use strict";e.i(812207);var t=e.i(108285),o=e.i(654479);e.i(374576);var i=e.i(120119);e.i(684326);var a=e.i(765090),n=e.i(162611),r=e.i(459088),s=e.i(112699),c=e.i(645975);let l=n.m`
  :host {
    position: relative;
    display: inline-block;
  }

  :host([data-error='true']) > input {
    color: ${({tokens:e})=>e.core.textError};
  }

  :host([data-error='false']) > input {
    color: ${({tokens:e})=>e.theme.textPrimary};
  }

  input {
    background: transparent;
    height: auto;
    box-sizing: border-box;
    color: ${({tokens:e})=>e.theme.textPrimary};
    font-feature-settings: 'case' on;
    font-size: ${({textSize:e})=>e.h4};
    caret-color: ${({tokens:e})=>e.core.backgroundAccentPrimary};
    line-height: ${({typography:e})=>e["h4-regular-mono"].lineHeight};
    letter-spacing: ${({typography:e})=>e["h4-regular-mono"].letterSpacing};
    -webkit-appearance: none;
    -moz-appearance: textfield;
    padding: 0px;
    font-family: ${({fontFamily:e})=>e.mono};
  }

  :host([data-width-variant='auto']) input {
    width: 100%;
  }

  :host([data-width-variant='fit']) input {
    width: 1ch;
  }

  .wui-input-amount-fit-mirror {
    position: absolute;
    visibility: hidden;
    white-space: pre;
    font-size: var(--local-font-size);
    line-height: 130%;
    letter-spacing: -1.28px;
    font-family: ${({fontFamily:e})=>e.mono};
  }

  .wui-input-amount-fit-width {
    display: inline-block;
    position: relative;
  }

  input::-webkit-outer-spin-button,
  input::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  input::placeholder {
    color: ${({tokens:e})=>e.theme.textSecondary};
  }
`;var d=function(e,t,o,i){var a,n=arguments.length,r=n<3?t:null===i?i=Object.getOwnPropertyDescriptor(t,o):i;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,o,i);else for(var s=e.length-1;s>=0;s--)(a=e[s])&&(r=(n<3?a(r):n>3?a(t,o,r):a(t,o))||r);return n>3&&r&&Object.defineProperty(t,o,r),r};let u=class extends t.f{constructor(){super(...arguments),this.inputElementRef=(0,a.J)(),this.disabled=!1,this.value="",this.placeholder="0",this.widthVariant="auto",this.maxDecimals=void 0,this.maxIntegers=void 0,this.fontSize="h4",this.error=!1}firstUpdated(){this.resizeInput()}updated(){this.style.setProperty("--local-font-size",n.i.textSize[this.fontSize]),this.resizeInput()}render(){return(this.dataset.widthVariant=this.widthVariant,this.dataset.error=String(this.error),this.inputElementRef?.value&&this.value&&(this.inputElementRef.value.value=this.value),"auto"===this.widthVariant)?this.inputTemplate():o.c`
      <div class="wui-input-amount-fit-width">
        <span class="wui-input-amount-fit-mirror"></span>
        ${this.inputTemplate()}
      </div>
    `}inputTemplate(){return o.c`<input
      ${(0,a.C)(this.inputElementRef)}
      type="text"
      inputmode="decimal"
      pattern="[0-9,.]*"
      placeholder=${this.placeholder}
      ?disabled=${this.disabled}
      autofocus
      value=${this.value??""}
      @input=${this.dispatchInputChangeEvent.bind(this)}
    />`}dispatchInputChangeEvent(){this.inputElementRef.value&&(this.inputElementRef.value.value=s.f.maskInput({value:this.inputElementRef.value.value,decimals:this.maxDecimals,integers:this.maxIntegers}),this.dispatchEvent(new CustomEvent("inputChange",{detail:this.inputElementRef.value.value,bubbles:!0,composed:!0})),this.resizeInput())}resizeInput(){if("fit"===this.widthVariant){let e=this.inputElementRef.value;if(e){let t=e.previousElementSibling;t&&(t.textContent=e.value||"0",e.style.width=`${t.offsetWidth}px`)}}}};u.styles=[r.e,r.j,l],d([(0,i.f)({type:Boolean})],u.prototype,"disabled",void 0),d([(0,i.f)({type:String})],u.prototype,"value",void 0),d([(0,i.f)({type:String})],u.prototype,"placeholder",void 0),d([(0,i.f)({type:String})],u.prototype,"widthVariant",void 0),d([(0,i.f)({type:Number})],u.prototype,"maxDecimals",void 0),d([(0,i.f)({type:Number})],u.prototype,"maxIntegers",void 0),d([(0,i.f)({type:String})],u.prototype,"fontSize",void 0),d([(0,i.f)({type:Boolean})],u.prototype,"error",void 0),u=d([(0,c.f)("wui-input-amount")],u),e.s([],538822)},497521,e=>{"use strict";e.i(812207);var t=e.i(108285),o=e.i(654479);e.i(374576);var i=e.i(120119);e.i(852634),e.i(864380),e.i(864576),e.i(839009),e.i(73944);var a=e.i(459088),n=e.i(645975),r=e.i(162611);let s=r.m`
  button {
    display: block;
    display: flex;
    align-items: center;
    padding: ${({spacing:e})=>e[1]};
    transition: background-color ${({durations:e})=>e.lg}
      ${({easings:e})=>e["ease-out-power-2"]};
    will-change: background-color;
    background-color: ${({tokens:e})=>e.theme.foregroundPrimary};
    border-radius: ${({borderRadius:e})=>e[32]};
  }

  wui-image {
    border-radius: ${({borderRadius:e})=>e[32]};
  }

  wui-text {
    padding-left: ${({spacing:e})=>e[1]};
    padding-right: ${({spacing:e})=>e[1]};
  }

  .left-icon-container {
    width: 24px;
    height: 24px;
    justify-content: center;
    align-items: center;
  }

  .left-image-container {
    position: relative;
    justify-content: center;
    align-items: center;
  }

  .chain-image {
    position: absolute;
    border: 1px solid ${({tokens:e})=>e.theme.foregroundPrimary};
  }

  /* -- Sizes --------------------------------------------------- */
  button[data-size='lg'] {
    height: 32px;
  }

  button[data-size='md'] {
    height: 28px;
  }

  button[data-size='sm'] {
    height: 24px;
  }

  button[data-size='lg'] .token-image {
    width: 24px;
    height: 24px;
  }

  button[data-size='md'] .token-image {
    width: 20px;
    height: 20px;
  }

  button[data-size='sm'] .token-image {
    width: 16px;
    height: 16px;
  }

  button[data-size='lg'] .left-icon-container {
    width: 24px;
    height: 24px;
  }

  button[data-size='md'] .left-icon-container {
    width: 20px;
    height: 20px;
  }

  button[data-size='sm'] .left-icon-container {
    width: 16px;
    height: 16px;
  }

  button[data-size='lg'] .chain-image {
    width: 12px;
    height: 12px;
    bottom: 2px;
    right: -4px;
  }

  button[data-size='md'] .chain-image {
    width: 10px;
    height: 10px;
    bottom: 2px;
    right: -4px;
  }

  button[data-size='sm'] .chain-image {
    width: 8px;
    height: 8px;
    bottom: 2px;
    right: -3px;
  }

  /* -- Focus states --------------------------------------------------- */
  button:focus-visible:enabled {
    background-color: ${({tokens:e})=>e.theme.foregroundSecondary};
    box-shadow: 0 0 0 4px ${({tokens:e})=>e.core.foregroundAccent040};
  }

  /* -- Hover & Active states ----------------------------------------------------------- */
  @media (hover: hover) {
    button:hover:enabled,
    button:active:enabled {
      background-color: ${({tokens:e})=>e.theme.foregroundSecondary};
    }
  }

  /* -- Disabled states --------------------------------------------------- */
  button:disabled {
    background-color: ${({tokens:e})=>e.theme.foregroundSecondary};
    opacity: 0.5;
  }
`;var c=function(e,t,o,i){var a,n=arguments.length,r=n<3?t:null===i?i=Object.getOwnPropertyDescriptor(t,o):i;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(e,t,o,i);else for(var s=e.length-1;s>=0;s--)(a=e[s])&&(r=(n<3?a(r):n>3?a(t,o,r):a(t,o))||r);return n>3&&r&&Object.defineProperty(t,o,r),r};let l={lg:"lg-regular",md:"lg-regular",sm:"md-regular"},d={lg:"lg",md:"md",sm:"sm"},u=class extends t.f{constructor(){super(...arguments),this.size="md",this.disabled=!1,this.text="",this.loading=!1}render(){return this.loading?o.c` <wui-flex alignItems="center" gap="01" padding="01">
        <wui-shimmer width="20px" height="20px"></wui-shimmer>
        <wui-shimmer width="32px" height="18px" borderRadius="4xs"></wui-shimmer>
      </wui-flex>`:o.c`
      <button ?disabled=${this.disabled} data-size=${this.size}>
        ${this.imageTemplate()} ${this.textTemplate()}
      </button>
    `}imageTemplate(){if(this.imageSrc&&this.chainImageSrc)return o.c`<wui-flex class="left-image-container">
        <wui-image src=${this.imageSrc} class="token-image"></wui-image>
        <wui-image src=${this.chainImageSrc} class="chain-image"></wui-image>
      </wui-flex>`;if(this.imageSrc)return o.c`<wui-image src=${this.imageSrc} class="token-image"></wui-image>`;let e=d[this.size];return o.c`<wui-flex class="left-icon-container">
      <wui-icon size=${e} name="networkPlaceholder"></wui-icon>
    </wui-flex>`}textTemplate(){let e=l[this.size];return o.c`<wui-text color="primary" variant=${e}
      >${this.text}</wui-text
    >`}};u.styles=[a.e,a.j,s],c([(0,i.f)()],u.prototype,"size",void 0),c([(0,i.f)()],u.prototype,"imageSrc",void 0),c([(0,i.f)()],u.prototype,"chainImageSrc",void 0),c([(0,i.f)({type:Boolean})],u.prototype,"disabled",void 0),c([(0,i.f)()],u.prototype,"text",void 0),c([(0,i.f)({type:Boolean})],u.prototype,"loading",void 0),u=c([(0,n.f)("wui-token-button")],u),e.s([],497521)}]);