(async()=>{
window.__raw=p=>'https://raw.githubusercontent.com/amane1234567jp-crypto/kotoba-tane/'+__sha+'/'+p;
window.__L=await fetch(__raw('locs.json')).then(r=>r.json());window.__lg=[];window.__c={};
const S='cannae-img-done';window.__dn=JSON.parse(localStorage.getItem(S)||'{}');const mark=(c,v)=>{__dn[c]=v;localStorage.setItem(S,JSON.stringify(__dn))};
const zz=window.__zz=ms=>new Promise(r=>setTimeout(r,ms));
const a=new RTCPeerConnection(),b=new RTCPeerConnection();a.onicecandidate=e=>e.candidate&&b.addIceCandidate(e.candidate);b.onicecandidate=e=>e.candidate&&a.addIceCandidate(e.candidate);window.__keep=[a,b,a.createDataChannel('k')];b.ondatachannel=e=>__keep.push(e.channel);await a.setLocalDescription(await a.createOffer());await b.setRemoteDescription(a.localDescription);await b.setLocalDescription(await b.createAnswer());await a.setRemoteDescription(b.localDescription);
const fb=(k,re)=>{let b=__c[k];if(!b||!b.isConnected)b=__c[k]=[...document.querySelectorAll('button,[role=button]')].find(b=>re.test(b.textContent));return b};
const LR=/ – ([a-z]{2,3}(-[A-Za-z0-9]+)?)\s*(arrow_drop_down)?\s*$/;
const lang=window.__lang=()=>{const b=fb('lang',LR);return b&&b.textContent.match(LR)[1]};
const on=b=>b&&!b.disabled&&b.getAttribute('aria-disabled')!='true'&&!/is-disabled/.test(b.className)?b:null;
const nx=()=>on(fb('next',/次の言語/)),sv=()=>on(fb('save',/^\s*未公開として保存\s*$/));
const H=k=>document.querySelector('[debug-id='+k+'-holder]');const names=window.__names=k=>[...H(k).querySelectorAll('[debug-id=asset-name]')].map(e=>e.textContent.trim());
const tile=n=>document.querySelector('[debug-id=tile-container][role=checkbox][aria-label="'+n+'"]');
const until=window.__until=async(f,ms,s=200)=>{const t=Date.now();while(Date.now()-t<ms){if(f())return true;await zz(s)}return !!f()};
const file=async(l,src,name)=>{for(let t=0;t<4;t++){try{const r=await fetch(__raw('img/'+l+'/'+src));if(r.ok)return new File([await r.blob()],name,{type:'image/jpeg'})}catch(e){}await zz(1500)}throw 'dl '+l+src};
const up=fs=>{const d=new DataTransfer();fs.forEach(f=>d.items.add(f));const i=document.querySelector('input[type=file]');i.files=d.files;i.dispatchEvent(new Event('change',{bubbles:true}))};
const attach=async(k,want)=>{for(const e of document.querySelectorAll('[debug-id=tile-container][role=checkbox][aria-checked=true]')){e.click();await zz(150)}
 for(const n of want){const t=tile(n);if(!t)throw 'notile '+n;t.click();if(!await until(()=>tile(n).getAttribute('aria-checked')=='true',15000,50))throw 'nocheck '+n}
 document.querySelector('button[aria-label=掲載情報にアタッチ]').click();if(!await until(()=>want.every(n=>names(k).includes(n)),30000))throw 'noattach '+k;return names(k).join()==want.join()?'ok':'NG '+names(k).join()};
const closers=k=>[...H(k).querySelectorAll('button')].filter(b=>/を削除/.test(b.getAttribute('aria-label')||'')||/^\s*close\s*$/.test(b.textContent));
const rm=async k=>{for(let g=0;g<12&&closers(k).length;g++){const s=closers(k).length;closers(k)[0].click();if(!await until(()=>closers(k).length<s,30000,50))throw 'noremove '+k}};
const close=window.__close=async()=>{const b=document.querySelector('button[aria-label=サイドパネルを閉じる]');if(b&&b.getClientRects().length){b.click();await zz(900)}};
const open=async k=>{await close();for(let t=0;t<3;t++){H(k).querySelector('[debug-id=open-asset-library-button] button').click();if(await until(()=>document.querySelector('input[type=file]')&&document.querySelector('[debug-id=tile-container]'),20000)){await zz(700);return}}throw 'noopen '+k};
const put=async(k,l,src,want)=>{const ok=()=>names(k).join()==want.join();if(ok())return 'same';await rm(k);await open(k);
 if(!await until(()=>want.every(n=>tile(n)),k=='regular-tablet-screenshots'?15000:600)){const M=want.map((n,i)=>[n,src[i]]).filter(x=>!tile(x[0]));const fs=await Promise.all(M.map(x=>file(l,x[1],x[0])));up(fs);if(!await until(()=>want.every(n=>tile(n)),120000,300))throw 'noupload '+k;await until(()=>want.every(n=>names(k).includes(n)),8000,300)}
 if(ok()){await close();return 'up'}await rm(k);const r=await attach(k,want);if(r!='ok')throw r;await close();return 'ord'};
const q=[1,2,3,4,5,6,7,8];
const one=window.__one=async c=>{const l=__L[c],r=[];const e=document.querySelector('button[aria-label="コンテンツを表示: タブレットのアセット"]');if(e&&!H('small-tablet-screenshots').querySelector('[debug-id=open-asset-library-button] button').getClientRects().length){e.click();await zz(1000)}
 r.push(await put('feature-graphic',l,['play-feature.jpg'],['v3-'+l+'-feature.jpg']));r.push(await put('phone-screenshots',l,q.map(i=>'play-phone-'+i+'.jpg'),q.map(i=>'v3-'+l+'-phone-'+i+'.jpg')));
 const T=q.map(i=>'v3b-'+l+'-tab-'+i+'.jpg');for(const k of ['small-tablet-screenshots','regular-tablet-screenshots'])r.push(await put(k,l,q.map(i=>'tab-'+i+'.jpg'),T));return r};
window.__save=async()=>{await close();const b=sv();if(!b)return 'nosave';b.click();return await until(()=>!sv(),60000,500)};
window.__next=async()=>{const l=lang();nx().click();if(!await until(()=>lang()!=l,30000,100))throw 'nonext'};
window.__all=async(n,skip=[])=>{window.__stop=0;let m=0;for(let i=0;i<70&&m<n&&!__stop;i++){const c=lang();if(!__dn[c]&&!skip.includes(c)){const t=Date.now();let e='',r;for(let a=0;a<3;a++){try{r=await one(c);e='';break}catch(x){e=String(x);await close();await zz(2000)}}
 const s=await __save();if(!e&&s!==false)mark(c,1);__lg.push((e?'ERR ':'')+c+' '+(e||r.join())+' '+Math.round((Date.now()-t)/1000)+'s'+(s===true?'':' save:'+s));m++}if(m<n)await __next()}__lg.push('END '+m+' left '+Object.keys(__L).filter(c=>!__dn[c]).length)};
return 1})()
