// EUR per unit, in tier order. Each row is [name, contents, prices, image IDs].
const CONFIG={
'BM-KIT-001':['Heritage Duo','Belt and wallet',[11.5,9.8,8.5],'k0'],
'BM-KIT-002':['Executive Trio','Diary, card holder and pen',[10.5,8.9,7.5],'k1'],
'BM-KIT-003':['Heritage Executive','Diary, wallet, card holder, belt, pen and keyring',[27,23.5,20],'k2'],
'BM-KIT-004':['Desk Essentials','Diary, round coaster, card case and pen',[16.5,14.2,12.5],'k3'],
'BM-KIT-005':['Welcome Trio','Diary, pen and card holder',[9.5,8.2,7],'k4'],
'BM-KIT-006':['Executive Welcome','Diary, pen, wallet and keyring',[14.5,12.5,10.8],'k5'],
'BM-KIT-007':['Professional Desk Kit','Diary, matching notebook, pen and card holder',[12.5,10.8,9.5],'k6'],
'BM-KIT-008':['Day One Joining Kit','Diary, insulated bottle, pen and ID holder',[13.5,11.8,10.2],'k7'],
'BM-KIT-009':['Executive Onboarding','Bottle, diary, zip pouch, keyring, pen and card holder',[21,18.5,16],'k8'],
'BM-KIT-010':['Jute Executive Kit','Tote, bottle, zip pouch, diary and pen',[13,11.2,9.5],'k9'],
'BM-BAG-001':['Leather Basket Bag','Two pieces • removable pouch • 380 g • drawstring and tassel',[26,21.5,18],'b0 b1 b2'],
'BM-BAG-002':['Green Croco Texture Sling Bag','Turn lock and rear zip pocket',[14.5,11.8,9.5],'b4 b3 b5'],
'BM-BAG-003':['Brown Croco Texture Sling Bag','Turn lock and rear zip pocket',[14.5,11.8,9.5],'b8 b6 b7'],
'BM-BAG-004':['Black Croco Texture Sling Bag','Turn lock and rear zip pocket',[14.5,11.8,9.5],'b11 b9 b10'],
'BM-BAG-005':['Distressed Leather Crossbody','Magnetic flap, zipped main opening, top handle and adjustable strap',[16.5,13.5,11.5],'b13 b12 b14'],
'BM-KIT-011':['Real 5-in-1 Gift Box','Belt, wallet, socks, pen and keychain in a gift box',[9.5,8.2,7],'f1 f0'],
'BM-KIT-012':['Pebbled Leather Zip Coin Pouch','Pebbled finish with zip closure and twin snaps on the back',[4.2,3.5,2.9],'f2 f3 f4'],
'BM-REF-001':['Black Dress Belt','Textured black strap with rectangular buckle',null,'f5'],
'BM-REF-002':['Cognac Belt','Smooth finish and gold-tone buckle',null,'f6'],
'BM-REF-003':['Tan Riveted Belt','Contrast stitching and antique brass-tone hardware',null,'f7'],
'BM-REF-004':['Two-tone Belt','Black outer face and brown reverse',null,'f8'],
'BM-REF-005':['Accordion Crossbody','Layered gussets, front flap and divided interior',null,'f9 f10 f11 f12 f13'],
'BM-REF-006':['Distressed Brown Duffle','Twin handles, side zip pocket and lined interior',null,'f16 f14 f15'],
'BM-REF-007':['Presentation Box','Brown square box with fitted lid',null,'f17'],
'BM-REF-008':['Braided Belt','Woven brown strap with silver-tone buckle',null,'f18'],
'BM-REF-009':['Dark Brown Belt','Stitched edges and rounded buckle',null,'f19'],
'BM-REF-010':['Burgundy Potli','Gold floral embroidery and drawstring tassel',null,'f20'],
'BM-REF-011':['Brown Travel Bag','Structured body, twin handles and front zip',null,'f21'],
'BM-REF-012':['Executive Briefcase','Black finish and twin zip pulls',null,'f22'],
'BM-REF-013':['Belt Gift Set','Belt, wallet and card holder in presentation box',null,'f23'],
'BM-REF-014':['Executive Gift Set','Diary, pen, wallet and envelope case',null,'f24'],
'BM-REF-015':['Chain Bag','Tan flap bag with gold-tone chain',null,'f25'],
'BM-REF-016':['Weekender Duffle','Black travel bag with shoulder strap',null,'f26'],
'BM-REF-017':['Welcome Kit','Diary, pen, keyring, card holder and envelope case',null,'f27']
};
const $=id=>document.getElementById(id),keys=Object.keys(CONFIG),sections=['kits','bags','factory','more'],names=['Corporate Gifting Atelier','Leather Bag Atelier','Factory Value Line','Belts, travel & accessories'],groupOf=i=>i<10?0:i<15?1:i<17?2:3,
eur=n=>'€'+n.toFixed(2),path=x=>'assets/images/'+x+'.webp',
note='Indicative only. Excludes freight/duty/VAT unless DDP selected. Sample approval required.',
mail='export@bluemaxcollection.shop',wa='https://wa.me/919958155819',
company='BLUEMAX COLLECTION LLP — Since 1978 — Direct Manufacturer, not a trading company.',
contact='Shamshir Ghezali · CEO &nbsp; / &nbsp; New Delhi, India · <a href="mailto:'+mail+'">'+mail+'</a> · <a href="'+wa+'">+91 9958155819</a> · <a href="https://bluemaxcollection.shop">bluemaxcollection.shop</a>';
document.querySelector('footer').innerHTML=`<h3>${company}</h3><p>90–105 skilled personnel. 800 leather bags/day. 1,500 wallets and cardholders/day. OEM & Private Label. Custom embossing, laser engraving, private-label packaging.</p><p>Europe bulk division: corporate gifting agencies, HR onboarding, importers, wholesalers, fashion private labels.</p><p>Indicative HS codes · belts 4203.30 · wallets 4202.31/39 · bags 4202.21/22/29 · diaries 4820.10 · pens 9608.10. Confirm classification before shipment.</p><p>Unless DDP is quoted, the importer with an EORI handles duty and import VAT. 19–21% is an illustrative VAT range only. Check destination rates.</p>${contact}`;
const caption=i=>i>=17?"OEM & Private Label · Concept visual; sample approval required.":i<10?'OEM & Private Label · Concept visual; sample approval required.':i<15?'OEM & Private Label · Sample approval required.':'Real Factory Product — High-Volume Value Line',
tiers=a=>!a?"<p>Price on request · 100–299 / 300–999 / 1000+</p>":'<div class="tiers">'+a.map((n,j)=>'<div>'+['100–299','300–999','1000+'][j]+'<strong>'+eur(n)+'</strong></div>').join('')+'</div>';
function card(i,print=false){
 const id=keys[i],[name,info,a,files]=CONFIG[id],images=files.split(' ');
 return `<article data-i="${i}"><div class="photo"><img src="${path(images[0])}" alt="${name} — ${info}" loading="${print?'eager':'lazy'}"></div>
 <div class="copy"><small>${id}</small><h3>${name}</h3><p>${info}</p><div class="tools"></div>${tiers(a)}<div class="fine">${caption(i)}</div>${print?'':'<button class="buy">Quote this item ↗</button>'}</div></article>`
}
if($('print')){
 for(let i=0;i<keys.length;){
 let g=groupOf(i),items=card(i++,true);
 if(i<keys.length&&groupOf(i)===g)items+=card(i++,true);
 $('print').insertAdjacentHTML('beforeend',`<section class="sheet"><small>BLUEMAX COLLECTION LLP &nbsp; / &nbsp; SINCE 1978</small><h2>${names[g]}</h2>${items}<aside>EUR per unit · ${note}<br>${contact}</aside></section>`)
 }
for(let [i,views] of [[16,['Front','Back snaps','Interior']],[21,['Front','Side','Base','Compartments','Construction']],[22,['Exterior','Side pocket','Lining']]]){
let [n,c,a,files]=CONFIG[keys[i]];
$('print').insertAdjacentHTML('beforeend',`<section class="sheet"><small>BLUEMAX COLLECTION LLP · ${keys[i]}</small><h2>${n} · Details</h2><div class="details">${files.split(' ').map((x,j)=>`<figure><img src="${path(x)}" alt="${n} — ${views[j]}"><figcaption>${views[j]}</figcaption></figure>`).join('')}</div><aside>${caption(i)}<br>${contact}</aside></section>`)
}
}else{
const dialog=document.querySelector('dialog');dialog.querySelector('button').onclick=()=>dialog.close();
const spots={b0:['Drawstring',51,34,'b2'],b1:['Removable pouch',50,43,'b2'],b2:['Drawstring',50,49],b4:['Turn lock',50,48,'b3'],b5:['Rear zip pocket',50,42],b8:['Turn lock',50,46],b6:['Rear zip pocket',50,40],b7:['Cotton-backed strap',28,37],b11:['Turn lock',50,48],b9:['Rear zip pocket',50,55],b13:['Top handle',50,22],b12:['Magnetic flap',50,42],b14:['Adjustable strap',57,47]};

function wire(el){
 let i=+el.dataset.i,files=CONFIG[keys[i]][3].split(' '),tools=el.querySelector('.tools'),pic=el.querySelector('.photo'),img=pic.firstChild;
 function button(parent,label,fn){let b=document.createElement('button');b.textContent=label;b.onclick=fn;parent.append(b);return b}
 function show(x){
 img.src=path(x);img.alt=CONFIG[keys[i]][0]+' · view '+(files.indexOf(x)+1);
 pic.querySelector('.spot')?.remove();
 if(spots[x]){
 let [label,left,top,to]=spots[x],b=button(pic,'+',()=>{if(to)show(to);detail.textContent=label+' · '+CONFIG[keys[i]][1]});
 b.className='spot';b.title=label;b.setAttribute('aria-label',label);b.style.left=left+'%';b.style.top=top+'%'}
 }
 button(pic,'Zoom ↗',()=>{let big=dialog.querySelector('img');big.src=img.src;big.alt=img.alt;dialog.showModal()}).className='zoom';
 img.onclick=()=>pic.querySelector('.zoom').click();
 if(i>=11&&i<=13)['Green','Brown','Black'].forEach((c,j)=>{let b=button(tools,c,()=>{let other=document.querySelector('article[data-i="'+(11+j)+'"]'),parent=other.parentElement;el.replaceWith(other);parent.append(el)});b.disabled=i===11+j});

 if(files.length>1)files.forEach((f,j)=>button(tools,i>=17?'View '+(j+1):i===16&&j===2?'Inside':['Front',i===15?'Contents':i===16?'Back snaps':'Detail','View 3'][j],()=>{detail.textContent=spots[f]?.[0]||'';show(f)}));
 let detail=document.createElement('div');tools.append(detail);show(files[0]);
 el.querySelector('.buy').onclick=()=>{$('group').selectedIndex=groupOf(i);populate();$('sku').value=keys[i];calc();location.hash='quote';$('quote').scrollIntoView()}
}
sections.forEach((s,g)=>{
 $(s).innerHTML='<small>Collection &nbsp; / &nbsp; 0'+(g+1)+'</small><h2>'+names[g]+'</h2><div class="grid">'+keys.map((k,i)=>groupOf(i)===g?'<div data-slot="'+i+'">'+card(i)+'</div>':'').join('')+'</div>';
 $('group').add(new Option(names[g],g))
});
document.querySelectorAll('article').forEach(wire);
function populate(){let s=$('sku');s.length=0;keys.forEach((k,i)=>{if(groupOf(i)==$('group').value)s.add(new Option(k+' · '+CONFIG[k][0],k))})}
function calc(){
 let k=$('sku').value,q=+$('qty').value,t=$('term').selectedIndex,p=CONFIG[k][2]?.[q>=1000?2:q>=300?1:0],sub=p*q,c=$('cost'),ready=!t||(c.value!==''&&c.validity.valid);
 $('extra').hidden=!t;
 let message=encodeURIComponent('Hello BLUEMAX, please quote '+q+' × '+k+' '+CONFIG[k][0]+' · '+$('term').value+(p?' · indicative unit '+eur(p):' · price on request')+'. Please confirm samples, charges and lead time. Destination: ');
 $('extra').hidden=!t||!p;
 if(!p&&$('qty').validity.valid){$('result').innerHTML=`<small>${k}</small><h3>Price on request</h3><p>${q} units · ${$('term').value} · Sample approval required.</p><a class='gold' href='${wa}?text=${message}'>WhatsApp quote ↗</a> <a href='mailto:${mail}?body=${message}'>Email enquiry</a>`;return}
 $('result').innerHTML=$('qty').validity.valid?`<small>${k} · ${q} units</small><p>Unit price &nbsp; ${eur(p)}</p><p>Subtotal &nbsp; ${eur(sub)}</p><h3>Indicative total<br>${ready?eur(sub+(t?+c.value:0)):'Charges pending'}</h3>${t?(t===1?'Add origin and loading charges.':'Add all delivery charges including freight, duty and VAT.') :''}<p>${note}</p><a class="gold" href="${wa}?text=${message}">WhatsApp quote ↗</a> <a href="mailto:${mail}?subject=${k}&body=${message}">Email enquiry</a>`:'Enter at least 100 whole units.'
}
populate();calc();document.querySelector('form').oninput=e=>{if(e.target===$('group'))populate();if(e.target!==$('cost'))$('cost').value='';calc()};document.querySelector('form').onsubmit=e=>e.preventDefault();
studio()
}
function studio(){
 const canvas=$('foil'),ctx=canvas.getContext('2d'),stage=$('stage'),grain=document.createElement('canvas');
 grain.width=1024;grain.height=704;
 const g=grain.getContext('2d');g.fillStyle='#18243a';g.fillRect(0,0,1024,704);
 for(let i=0;i<135000;i++){g.fillStyle=Math.random()<.5?'#ffffff0c':'#0002';g.fillRect(Math.random()*1024,Math.random()*704,3,1.4)}
 let logo,texture,run=true;
 function paint(){
 ctx.drawImage(grain,0,0);ctx.strokeStyle='#d4af37';ctx.lineWidth=3;ctx.strokeRect(26,26,972,652);ctx.strokeRect(34,34,956,636);
 const m=document.createElement('canvas');m.width=1024;m.height=704;let a=m.getContext('2d');
 if(logo){let s=Math.min(640/logo.width,360/logo.height);a.drawImage(logo,512-logo.width*s/2,352-logo.height*s/2,logo.width*s,logo.height*s)}
 else{a.textAlign='center';a.font='86px Georgia';a.fillText('BLUEMAX',512,346);a.font='30px Georgia';a.fillText('C O L L E C T I O N',512,411)}
 a.globalCompositeOperation='source-in';
 let gold=a.createLinearGradient(300,190,650,540);['#a97725','#ffedaf','#bd8829','#ffe698'].forEach((c,i)=>gold.addColorStop(i/3,c));
 for(let [dy,color] of [[3,'#728098'],[-3,'#020510'],[0,$('finish').selectedIndex?'#0d1627':gold]]){a.fillStyle=color;a.fillRect(0,0,1024,704);ctx.drawImage(m,0,dy)}
 if(texture)texture.needsUpdate=true
 }
 paint();$('finish').onchange=paint;$('logo').onchange=e=>{let f=e.target.files[0];if(!f)return;let im=new Image();im.onload=()=>{URL.revokeObjectURL(im.src);logo=im;paint()};im.onerror=()=>alert('Choose a valid PNG');im.src=URL.createObjectURL(f)};
 $('spin').onclick=()=>{run=!run;$('spin').textContent=run?'Pause rotation':'Resume rotation';stage.classList.toggle('paused',!run)};
 function fallback(){stage.classList.remove('live');$('status').textContent='CSS preview · 3D rendering unavailable.'}
 function init(){
 try{
 const T=window.THREE,r=new T.WebGLRenderer({alpha:true,antialias:true}),scene=new T.Scene(),cam=new T.PerspectiveCamera(38,1,.1,50),box=new T.Group();
 cam.position.z=9;scene.add(box);texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;
 const mat=(color,metalness)=>new T.MeshStandardMaterial({color,metalness,roughness:.38}),blue=mat(0x152037,.15),gold=mat(0xd4af37,.62);
 function slab(w,h,d,z,m){let mesh=new T.Mesh(new T.BoxGeometry(w,h,d),m);mesh.position.z=z;box.add(mesh)}
 slab(4,2.75,.7,-.2,blue);slab(4.05,2.8,.055,.15,gold);slab(4.08,2.805,.24,.295,[blue,blue,blue,blue,new T.MeshStandardMaterial({map:texture,roughness:.55}),blue]);
 scene.add(new T.HemisphereLight(0xffffff,0xb79772,1.7));let light=new T.DirectionalLight(0xffecd0,2.6);light.position.set(3,5,5);scene.add(light);
 stage.append(r.domElement);stage.classList.add('live');r.domElement.onwebglcontextlost=()=>{r.setAnimationLoop(null);fallback()};
 new ResizeObserver(()=>{let w=stage.clientWidth,h=stage.clientHeight;r.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()}).observe(stage);
 r.setPixelRatio(Math.min(devicePixelRatio,2));box.rotation.set(-.42,-.32,-.08);
 let drag=false;stage.onpointerdown=e=>{drag=true;stage.setPointerCapture(e.pointerId)};stage.onlostpointercapture=()=>drag=false;stage.onpointermove=e=>{if(drag){box.rotation.y+=e.movementX*.012;box.rotation.x+=e.movementY*.012}};
 r.setAnimationLoop(()=>{if(run&&!drag)box.rotation.y+=.003;r.render(scene,cam)})
 }catch{fallback()}
 }
 if(window.THREE)init();else window.addEventListener('load',init)
}
