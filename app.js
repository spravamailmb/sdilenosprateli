const el=s=>document.querySelector(s),main=el('main'),cook=el('#cook');
const paths={
heart:'M20.7 5.5a5.6 5.6 0 0 0-8 .1L12 6.4l-.7-.8a5.6 5.6 0 0 0-8 7.9L12 22l8.7-8.5a5.6 5.6 0 0 0 0-8Z',
basket:'M2 9h20l-2.6 11H4.6ZM6 9l4-6m8 6-4-6m-6 10 .4 3m3.6-3v3m4-3-.4 3',
book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
find:'M17 10a7.2 7.2 0 1 1-14.4 0 7.2 7.2 0 1 1 14.4 0Zm-2 5 6 6',
down:'m6 9 6 6 6-6',close:'M5 5l14 14m0-14L5 19',plus:'M4 12h16M12 4v16',minus:'M4 12h16',check:'m4 12 5 5L20 6',
chef:'M6 17v-2a5 5 0 0 1 1-10 6 6 0 0 1 10 0 5 5 0 0 1 1 10v2Zm0 0v4h12v-4M10 17l-1-5m5 5 1-5',
copy:'M9 8h11v13H9zM5 16H3V3h12v2',list:'M8 5h13M8 12h13M8 19h13M3 5h.2M3 12h.2M3 19h.2'};
const icon=k=>`<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[k]}"/></svg>`;
document.querySelectorAll('[data-icon]').forEach(n=>n.innerHTML=icon(n.dataset.icon));
const read=(key,d)=>{try{return JSON.parse(localStorage['eva.'+key])??d}catch{return d}};
let fave=read('f',[]),cart=read('b',{}),checked=read('c',{}),query='',cat='',scrollBack=0,from='#recepty',timer,current,step=0,variant=0,portions=0;
function notify(s){clearTimeout(timer);el('#toast').textContent=s;timer=setTimeout(()=>el('#toast').textContent='',2500)}
function counts(){el('#nf').textContent=fave.length||'';el('#nb').textContent=Object.keys(cart).length||''}
function save(){counts();try{for(const [k,v] of Object.entries({f:fave,b:cart,c:checked})) localStorage['eva.'+k]=JSON.stringify(v)}catch{notify('Změny zůstanou jen do zavření stránky.')}}
const norm=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[^a-z0-9]+/g,' ').trim();
const by=id=>recipes[id-1], home=()=>!location.hash||location.hash==='#uvod',favPage=()=>location.hash==='#oblibene';
for(const r of recipes){
 r.slug='#recept/'+norm(r.title).replaceAll(' ','-');
 r.words=norm([r.title,r.french,r.sub,chapters[r.cat],...r.ing].join(' '));
 r.base=r.id===53?2:Number(r.sub.match(/(?:^|·\s*)(\d+) porc/)?.[1]||0);
}
function favButton(id){const on=fave.includes(id);return `<button type="button" class="round fav" aria-pressed="${on}" aria-label="${on?'Odebrat z oblíbených':'Přidat k oblíbeným'} · ${by(id).title}" data-fav="${id}">${icon('heart')}</button>`}
function entry(r){return `<article class="card"><a href="${r.slug}"><div class="frame"><img src="foto/${r.id}.webp" loading="lazy" alt=""></div><div class="meta">${chapters[r.cat]}</div><h3>${r.title}</h3></a>${favButton(r.id)}</article>`}
const initial=[15,5,44,24,53,36,17,37,29,10,4,48];
const order=[...new Set(initial.concat(recipes.map(r=>r.id)))].map(by);
function catalogue(){
 const r=by(53);
 main.innerHTML=(home()?`<section class="feature"><div class="featureText"><div class="eyebrow">Novinka z druhého dílu</div>
 <h1>Salát s teplým<br>kozím sýrem</h1><p class="fr">${r.french}</p>
 <div class="actions"><a class="primary" href="${r.slug}">${icon('book')}Zobrazit recept</a>${favButton(53)}</div></div>
 <a class="heroimg" href="${r.slug}"><img fetchpriority="high" src="foto/53.webp" alt="${r.title}"></a></section>`:'')+
 `<section id="recepty"><div class="tools"><h2>${favPage()?'Oblíbené':'Všechny recepty'} <span id="num" aria-live="polite"></span></h2>
 <div class="filters"><label>${icon('find')}<input type="search" aria-label="Hledat recept nebo surovinu" placeholder="Hledat recept nebo surovinu"></label>
 <label class="select">${icon('list')}<select aria-label="Kapitola"><option value="">Všechny kapitoly</option>${chapters.map((c,i)=>`<option value="${i}">${c}</option>`).join('')}</select>${icon('down')}</label></div></div>
 <div class="grid"></div></section>`;
 const search=el('input'),filter=el('select');search.value=query;filter.value=cat;
 search.oninput=()=>{query=search.value;grid()};filter.onchange=()=>{cat=filter.value;grid()};grid()
}
function grid(){
 const terms=norm(query).split(' ').filter(Boolean).map(t=>t.length>=4?t.replace(/(ami|emi|ou|em|um|[aeiouy])$/,''):t);
 const list=order.filter(r=>(cat===''||r.cat===+cat)&&(!favPage()||fave.includes(r.id))&&terms.every(w=>r.words.includes(w)));
 el('#num').textContent=list.length;
 const empty=favPage()&&!fave.length;
 el('.grid').innerHTML=list.map(entry).join('')||`<div class="blank">${empty?icon('heart'):icon('find')}<h3>${empty?'Zatím tu nejsou žádné recepty':'Žádný recept neodpovídá výběru'}</h3>${empty?'<p>Recept si uložíte klepnutím na srdíčko.</p><a class="primary" href="#recepty">Prohlédnout recepty</a>':'<button class="primary" id="reset">Zrušit filtry</button>'}</div>`
}
const fractions={'¼':.25,'½':.5,'¾':.75,'1/3':1/3};
function amount(n){
 const whole=Math.floor(n+1e-6),rem=n-whole;
 for(const [sign,v] of Object.entries({...fractions,'⅓':1/3,'⅔':2/3}).reverse())if(Math.abs(rem-v)<.00001)return (whole||'')+sign;
 return n.toLocaleString('cs-CZ',{maximumFractionDigits:2})
}
function scale(s,r,n){
 if(!r.base||n===r.base)return s;
 return adjusted(s,n/r.base)
}
function items(r,v=0){
 let group=0;return r.ing.map((s,i)=>{if(s.startsWith('/'))group++;return {s,i,group}}).filter(x=>r.id!==28||x.group===1||x.group===v+2)
}
function note(s){return s.replace(/na straně (\d+)/g,(_,n)=>`v receptu <a href="${by(n).slug}">${by(n).title}</a>`)}
const sauces=['Provensálské','Kari','Roquefort'];
const portionsLabel=(r,n)=>r.id===53?`Předkrm pro ${n}`:`${n} ${n<=4?'porce':'porcí'}`;
function updateIngredients(){
 const r=current,n=portions;
 const inList=cart[r.id],same=inList&&inList.n===n&&inList.v===variant;
 el('#ingredients').innerHTML=`<h2>Suroviny</h2>${r.base?`<div class="counter"><button data-add="-1" aria-label="Ubrat porci" ${n<=1?'disabled':''}>${icon('minus')}</button><span aria-live="polite">${portionsLabel(r,n)}</span><button data-add="1" aria-label="Přidat porci" ${n>=32?'disabled':''}>${icon('plus')}</button></div>`:''}
 ${r.base&&n!==r.base?'<p class="caption">Přepočet je orientační. Množství v textu postupu platí pro původní porce.</p>':''}
 ${r.id===28?`<label class="select"><select aria-label="Varianta omáčky" id="sauce">${sauces.map((s,i)=>`<option ${i===variant?'selected':''} value="${i}">${s}</option>`).join('')}</select>${icon('down')}</label>`:''}
 ${items(r,variant).map(({s})=>s.startsWith('/')?`<h4>${s.slice(1)}</h4>`:s.startsWith('!')?`<p>${note(s.slice(1))}</p>`:`<div class="ing">${scale(s,r,n)}</div>`).join('')}
 <button class="secondary" id="buy">${icon(same?'check':'basket')}${same?'Otevřít nákupní seznam':inList?'Upravit v seznamu':'Na nákupní seznam'}</button>`;
 if(el('#sauce'))el('#sauce').onchange=e=>{variant=Number(e.target.value);updateIngredients();instructions()}
}
function steps(){return current.st.filter(([h])=>!h.startsWith('*')||h.slice(1)===sauces[variant])}
function instructions(){
 el('#steps').innerHTML=steps().map(([h,s],i)=>`<li><span>${i+1}</span><div>${h?`<h4>${h.replace('*','')}</h4>`:''}${s}</div></li>`).join('')
}
function detail(r){
 current=r;variant=cart[r.id]?.v??0;portions=cart[r.id]?.n??r.base;
 main.innerHTML=`<a class="back" href="${from}" id="back">${icon('list')} ${from==='#oblibene'?'Oblíbené':from==='#nakup'?'Nákupní seznam':'Zpět na recepty'}</a>
 <div class="detail"><img class="dish" src="foto/${r.id}.webp" alt="${r.title}">
 <div><div class="eyebrow">${chapters[r.cat]}</div><h1>${r.title}</h1>${r.french?`<div class="fr">${r.french}</div>`:''}
 <div class="sub">${r.sub}</div>${r.story?`<p class="story">${r.story}</p>`:''}
 <div class="actions"><button class="primary" id="start">${icon('chef')}Začít vařit</button>${favButton(r.id)}</div></div></div>
 <div class="columns"><aside id="ingredients"></aside><section class="method"><h2>Postup</h2><ol id="steps"></ol>${r.tip?`<div class="tip"><h3>Evin tip</h3>${note(r.tip)}</div>`:''}</section></div>`;
 updateIngredients();instructions()
}
function cooking(){
 const a=steps(),[h,s]=a[step];
 cook.innerHTML=`<div class="split"><div class="eyebrow">Krok ${step+1} z ${a.length}</div><button id="leave" class="round" aria-label="Zavřít">${icon('close')}</button></div>
 <progress max="${a.length}" value="${step+1}"></progress><h3>${h.replace('*','')||current.title}</h3><div class="large" aria-live="polite">${s}</div>
 <details><summary>Suroviny ${portions?' · '+portionsLabel(current,portions):''}</summary>${items(current,variant).filter(x=>!x.s.startsWith('!')).map(({s})=>s.startsWith('/')?`<h4>${s.slice(1)}</h4>`:`<div class="ing">${scale(s,current,portions)}</div>`).join('')}</details>
 <div class="split"><button class="secondary" id="prev" ${step?'':'disabled'}>Zpět</button><button class="primary" id="next">${step===a.length-1?'Hotovo':'Další krok'}</button></div>`;
 if(!cook.open)cook.showModal();cook.scrollTop=0;el('#next').focus({preventScroll:true})
}
function shopLines(r){
 const {n,v}=cart[r.id];return items(r,v).filter(x=>!x.s.startsWith('!')).map(({s,i})=>({id:r.id+'-'+i,text:scale(s,r,n)}))
}
const shoppingTitle=r=>[r.title,cart[r.id].n?portionsLabel(r,cart[r.id].n):'',r.id===28?sauces[cart[r.id].v]:''].filter(Boolean).join(' · ');
function shopping(){
 const a=Object.keys(cart).map(by);
 main.innerHTML=`<section class="shopping"><div class="split"><h1>Nákupní seznam</h1>${a.length?`<button class="secondary" id="copy">${icon('copy')}Kopírovat seznam</button>`:''}</div>${a.map(r=>`<article><div class="split"><h3><a href="${r.slug}">${shoppingTitle(r)}</a></h3><button data-remove="${r.id}" class="round" aria-label="Odebrat z nákupu">${icon('close')}</button></div>
 ${shopLines(r).map(({id,text})=>text.startsWith('/')?`<h4>${text.slice(1)}</h4>`:`<label class="item"><input type="checkbox" data-shop="${id}" ${checked[id]?'checked':''}><span>${text}</span></label>`).join('')}</article>`).join('')||`<div class="blank">${icon('basket')}<h3>Seznam je zatím prázdný</h3><p>V receptu pod surovinami vyberte „Na nákupní seznam“.</p><a class="primary" href="#recepty">Prohlédnout recepty</a></div>`}</section>`
}
function clearChecks(id){Object.keys(checked).forEach(k=>{if(k.startsWith(id+'-'))delete checked[k]})}
function about(){
 main.innerHTML=`<section class="about"><img class="dish" src="foto/44.webp" alt="Hruškový Tarte Tatin"><div><div class="eyebrow">Eva Belon</div><h1>O kuchařce</h1>${intro.map(s=>`<p>${s}</p>`).join('')}</div></section>`
}
let restore=false;
function render(){
 if(cook.open)cook.close();const hash=location.hash,r=recipes.find(r=>r.slug===hash);
 document.querySelectorAll('nav a').forEach(n=>{if(n.hash===hash||n.id==='browse'&&(r||home()))n.setAttribute('aria-current','page');else n.removeAttribute('aria-current')});
 document.title=(r?.title||({'#pribeh':'O kuchařce','#nakup':'Nákupní seznam','#oblibene':'Oblíbené'})[hash]||'Sdíleno s přáteli')+' · '+(home()?'Eva Belon':'Sdíleno s přáteli');
 if(r)detail(r);else if(hash==='#pribeh')about();else if(hash==='#nakup')shopping();else catalogue();
 window.scrollTo(0,restore&&hash===from?scrollBack:0);restore=false
}
history.scrollRestoration='manual';
window.addEventListener('hashchange',e=>{if(new URL(e.oldURL).hash.startsWith('#recept/')&&location.hash===from)restore=true;render()});
document.addEventListener('change',e=>{if(e.target.dataset.shop){checked[e.target.dataset.shop]=e.target.checked;save()}});
document.addEventListener('click',async e=>{
 const b=e.target.closest('button,a');if(!b)return;
 if(b.tagName==='A'){
 if(e.ctrlKey||e.metaKey||e.shiftKey)return;
 if(b.hash.startsWith('#recept/')&&!location.hash.startsWith('#recept/')){from=location.hash||'#uvod';scrollBack=scrollY}
 if(b.id==='back')restore=true;
 if(b.closest('header,footer')||b.closest('.blank')){query='';cat='';restore=false}
 if(b.hash===location.hash){e.preventDefault();render()}return
 }
 let {fav,remove,add}=b.dataset;
 if(fav){
 const id=+fav,on=fave.includes(id);fave=on?fave.filter(i=>i!==id):[...fave,id];save();
 if(favPage())grid();else document.querySelectorAll('[data-fav="'+fav+'"]').forEach(n=>n.outerHTML=favButton(id));
 notify(on?'Odebráno z oblíbených':'Uloženo do oblíbených')
 }
 if(remove){delete cart[remove];clearChecks(remove);save();shopping();notify('Odebráno ze seznamu')}
 if(add){portions+=Number(add);updateIngredients()}
 switch(b.id){
 case 'reset':cat=query='';catalogue();break;
 case 'start':step=0;cooking();break;
 case 'next':if(step===steps().length-1)cook.close();else{step++;cooking()}break;
 case 'prev':if(step>0)step--;cooking();break;
 case 'leave':cook.close();break;
 case 'buy':{
 const id=current.id;
 if(cart[id]?.n===portions&&cart[id].v===variant)location.hash='nakup';
 else{clearChecks(id);cart[id]={n:portions,v:variant};save();updateIngredients();notify('Suroviny jsou na nákupním seznamu')}break}
 case 'copy':{
 const text=Object.keys(cart).map(by).map(r=>[shoppingTitle(r),...shopLines(r).filter(x=>!checked[x.id]).map(x=>x.text.replace(/^\//,''))].join('\n')).join('\n\n');
 try{await navigator.clipboard.writeText(text);notify('Zkopírovány neodškrtnuté suroviny')}catch{let field=document.createElement('textarea');field.value=text;b.parentNode.after(field);field.select();notify('Vybraný text můžete zkopírovat ručně.')}break}
 }
});
counts();render()
