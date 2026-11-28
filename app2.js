/* phase 1 add-ons: deeper tafsir, adhkar + cards, wird, prayer times, more menu */
(function(){
const RAW='https://raw.githubusercontent.com/spa5k/tafsir_api/main/tafsir/';const CDN='https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir/';
const DATA_NOTE='. البيانات عبر مشروع tafsir_api (MIT) ومكتبة QUL';
const G={ت:'تفسير',غ:'غريب القرآن',إ:'إعراب',ك:'معاني الكلمات'};
const SRC={
 m:{g:'ت',n:'الميسر',s:'التفسير الميسر، نخبة من علماء التفسير بإشراف مجمع الملك فهد لطباعة المصحف الشريف. البيانات عبر api.alquran.cloud'},
 j:{g:'ت',n:'الجلالين',s:'تفسير الجلالين، جلال الدين المحلي وجلال الدين السيوطي. البيانات عبر api.alquran.cloud'},
 s:{g:'ت',n:'السعدي',s:'تفسير السعدي (تيسير الكريم الرحمن)، عبدالرحمن بن ناصر السعدي. البيانات عبر Quran.com API'},
 k:{g:'ت',n:'ابن كثير',s:'تفسير القرآن العظيم، الحافظ إسماعيل بن عمر بن كثير. البيانات عبر Quran.com API'},
 t:{g:'ت',n:'الطبري',c:'ar-tafsir-al-tabari',s:'جامع البيان في تأويل القرآن (تفسير الطبري)، محمد بن جرير الطبري'+DATA_NOTE},
 q:{g:'ت',n:'القرطبي',c:'ar-tafseer-al-qurtubi',s:'الجامع لأحكام القرآن (تفسير القرطبي)، أبو عبدالله القرطبي'+DATA_NOTE},
 b:{g:'ت',n:'البغوي',c:'ar-tafsir-al-baghawi',s:'معالم التنزيل (تفسير البغوي)، الحسين بن مسعود البغوي'+DATA_NOTE},
 w2:{g:'ت',n:'الوسيط (طنطاوي)',c:'ar-tafsir-al-wasit',s:'التفسير الوسيط، محمد سيد طنطاوي'+DATA_NOTE},
 mk:{g:'ت',n:'المختصر',c:'ar-tafsir-al-mukhtasar',s:'المختصر في تفسير القرآن الكريم، مركز تفسير للدراسات القرآنية'+DATA_NOTE},
 ta:{g:'ت',n:'التحرير والتنوير',c:'ar-tafseer-tahrir-al-tanwir',s:'التحرير والتنوير، محمد الطاهر ابن عاشور'+DATA_NOTE},
 gs:{g:'غ',n:'السراج في غريب القرآن',c:'asseraj-fi-bayan-gharib-alquran',s:'السراج في بيان غريب القرآن'+DATA_NOTE+'. النص قد يشمل عدة آيات متجاورة'},
 gm:{g:'غ',n:'الميسر في الغريب',c:'al-muyassar-fi-al-gharib',s:'الميسر في الغريب'+DATA_NOTE},
 id:{g:'إ',n:'إعراب الدرويش',c:'i-rab-al-quran-li-al-darwish',s:'إعراب القرآن وبيانه، محيي الدين الدرويش'+DATA_NOTE+'. النص قد يشمل عدة آيات متجاورة'},
 ij:{g:'إ',n:'الجدول في الإعراب',c:'al-jadwal-fi-i-rab-al-quran',s:'الجدول في إعراب القرآن'+DATA_NOTE},
 im:{g:'إ',n:'إعراب الميسر',c:'al-i-rab-al-muyassar',s:'إعراب الميسر'+DATA_NOTE},
 w:{g:'ك',n:'كلمة بكلمة (EN)',s:'معنى كل كلمة بالإنجليزية: Quran.com word-by-word translation. البيانات عبر Quran.com API'}
};
let grp=L('sgrp','ت');
const cc={};
function fetchC(slug,n,i){const k=slug+'/'+n+'/'+i;return cc[k]||(cc[k]=fetch(CDN+k+'.json').then(r=>{if(!r.ok)throw 0;return r.json()}).catch(()=>fetch(RAW+k+'.json').then(r=>{if(r.status==404)return {text:''};if(!r.ok)throw 0;return r.json()})).then(j=>j.text||(j.ayahs&&j.ayahs[0]&&j.ayahs[0].text)||'').catch(e=>{delete cc[k];throw e}))}
function rows(){
 $('sTabs').className='';
 $('sTabs').innerHTML='<div class="tt g">'+Object.keys(G).map(g=>`<button data-g="${g}" class="${g==grp?'on':''}">${G[g]}</button>`).join('')+'</div><div class="tt src">'+Object.keys(SRC).filter(k=>SRC[k].g==grp).map(k=>`<button data-k="${k}" class="${k==stab?'on':''}">${SRC[k].n}</button>`).join('')+'</div>'}
window.sheet=function(n,i){sel=[n,i];document.querySelectorAll('.ay.sel').forEach(x=>x.classList.remove('sel'));const el=document.querySelector('.ay[data-i="'+i+'"]');el&&el.classList.add('sel');
 if(!SRC[stab])stab='m';grp=SRC[stab].g;
 $('sT').textContent='سورة '+Q[n-1].a+' · آية '+AR(i);$('sA').textContent=Q[n-1].v[i-1];rows();
 bmu();$('shade').classList.add('on');$('sheet').classList.add('on');body();if(n<114)load(n+1).catch(()=>{})};
window.body=function(){const [n,i]=sel,B=$('sB'),S=SRC[stab];$('sS').textContent='المصدر: '+S.s;B.textContent='جارٍ التحميل...';B.scrollTop=0;
 const chk=()=>sel[0]==n&&sel[1]==i&&SRC[stab]===S;
 const fail=()=>{if(chk())B.textContent='تعذر التحميل، تأكد من الاتصال وحاول مرة أخرى.'};
 if(S.c){fetchC(S.c,n,i).then(t=>{if(chk())B.textContent=t||'لا يوجد نص لهذه الآية في هذا المصدر.'}).catch(fail);return}
 load(n).then(d=>{if(!chk())return;if(stab=='w'){const w=d.w[i-1];B.innerHTML=w.length?'<div class="wd">'+w.map(x=>`<div><div class="a">${x[0]}</div><div class="e">${x[1]}</div></div>`).join('')+'</div>':'';if(!w.length)B.textContent='لا توجد بيانات'}else B.textContent=d[stab][i-1]||'لا يوجد تفسير خاص بهذه الآية في هذا المصدر (قد تكون مشمولة في تفسير آية قريبة).'}).catch(fail)};
$('sTabs').onclick=e=>{const g=e.target.closest('[data-g]');if(g){grp=g.dataset.g;stab=Object.keys(SRC).find(k=>SRC[k].g==grp);S('stab',stab);S('sgrp',grp);rows();body();return}const b=e.target.closest('[data-k]');if(!b)return;stab=b.dataset.k;S('stab',stab);rows();body()};

/* ---------- views ---------- */
const hideX=()=>document.querySelectorAll('.view').forEach(v=>v.classList.remove('on'));
const _home=window.home,_open=window.open_;
window.home=function(k){hideX();return _home(k)};window.open_=function(n,a){hideX();return _open(n,a)};
function showView(id,dk){$('home').style.display='none';$('reader').style.display='none';hideX();$(id).classList.add('on');dockOn(dk);scrollTo(0,0)}
const mk=(id,html)=>{const d=document.createElement('div');d.className='view';d.id=id;d.innerHTML=html;document.body.insertBefore(d,document.querySelector('.player'))};
const bk='<button class="rb" data-bk>→ رجوع</button>';

/* ---------- adhkar ---------- */
mk('adhkar',`<div class="vh"><h2>الأذكار والأدعية</h2></div>
<div class="chips" id="adc"></div>
<div class="card search"><span>🔍</span><input id="adq" placeholder="ابحث في الأذكار والأدعية" autocomplete="off"></div>
<div class="grid" id="adg"></div><div class="foot">حصن المسلم، د. سعيد بن علي بن وهف القحطاني · البيانات عبر github.com/rn0x/Adhkar-json</div>`);
mk('adch',`<div class="vh">${bk}<h2 id="adt"></h2></div><div id="adl"></div><div class="foot">المصدر: حصن المسلم، د. سعيد بن علي بن وهف القحطاني</div>`);
const SC=[[1,'أذكار الصباح والمساء'],[2,'أذكار النوم'],[27,'أذكار بعد الصلاة'],[3,'الاستيقاظ'],[96,'دعاء السفر'],[69,'قبل الطعام'],[49,'دعاء المريض'],[35,'دعاء الكرب']];
$('adc').innerHTML=SC.map((c,i)=>`<button class="chip${i<3?' gold':''}" data-c="${c[0]}">${c[1]}</button>`).join('');
const normA=s=>s.replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه');
function adGrid(){const q=normA($('adq').value.trim());
 if(!q){$('adg').innerHTML=AD.map(c=>`<div class="s card" data-c="${c.i}"><div class="no"><span>${AR(c.i)}</span></div><div><div class="nm" style="font-size:20px;font-family:Cairo">${c.c}</div><div class="sb">${AR(c.a.length)} ${c.a.length>10?'ذكرًا':'ذكر'}</div></div></div>`).join('');return}
 const r=[];AD.forEach(c=>{if(normA(c.c).includes(q))r.push([c,-1]);else c.a.forEach((a,k)=>{if(r.length<80&&normA(a.t).includes(q))r.push([c,k])})});
 $('adg').innerHTML=r.map(([c,k])=>`<div class="s card" data-c="${c.i}"><div class="no"><span>${AR(c.i)}</span></div><div><div class="nm" style="font-size:19px;font-family:Cairo">${c.c}</div><div class="sb">${k<0?'عنوان الباب':normA(c.a[k].t).slice(0,70)+'...'}</div></div></div>`).join('')||'<p style="padding:20px;color:var(--mut)">لا نتائج</p>'}
$('adq').oninput=adGrid;adGrid();
let curC=null;const done={};
function chapter(id){const c=AD.find(x=>x.i==id);curC=c;showView('adch','more');$('adt').textContent=c.c;
 $('adl').innerHTML=c.a.map((a,k)=>`<div class="card dk" data-k="${k}"><div class="tx">${a.t}</div><div class="row">${a.n>1?`<button class="cnt" data-cnt="${k}" data-n="${a.n}">${AR(a.n)}<small>تكرار</small></button>`:`<button class="cnt" data-cnt="${k}" data-n="1">١<small>مرة</small></button>`}<button class="sm2" data-card="${k}">🖼 تحميل كبطاقة</button><button class="sm2" data-copy="${k}">نسخ</button></div><div class="srcl">حصن المسلم · ${c.c} · ${AR(k+1)}/${AR(c.a.length)}</div></div>`).join('')}
document.addEventListener('click',e=>{
 const c=e.target.closest('[data-c]');if(c&&(c.closest('#adg')||c.closest('#adc'))){chapter(+c.dataset.c);return}
 const bkb=e.target.closest('[data-bk]');if(bkb){showView('adhkar','adhkar');return}
 const ct=e.target.closest('[data-cnt]');if(ct){let n=+ct.dataset.n;let cur=ct.dataset.cur==null?n:+ct.dataset.cur;if(cur>0)cur--;ct.dataset.cur=cur;ct.firstChild.textContent=AR(cur);ct.classList.toggle('done',cur==0);if(cur==0)ct.firstChild.textContent='✓';if(navigator.vibrate)navigator.vibrate(8);return}
 const cp=e.target.closest('[data-copy]');if(cp){const a=curC.a[+cp.dataset.copy];navigator.clipboard&&navigator.clipboard.writeText(a.t+'\n\n— حصن المسلم · '+curC.c);cp.textContent='تم النسخ';setTimeout(()=>cp.textContent='نسخ',1200);return}
 const cd=e.target.closest('[data-card]');if(cd){const a=curC.a[+cd.dataset.card];cardModal(a.t,curC.c,'حصن المسلم · د. سعيد بن علي بن وهف القحطاني');return}
});

/* ---------- card image ---------- */
mk('x','');document.getElementById('x').remove();
const md=document.createElement('div');md.className='modal';md.id='cm';md.innerHTML='<img id="ci" alt=""><div class="mrow"><button class="gbtn sm" id="cdl">⬇ تحميل الصورة</button><button class="sm2" id="cth">☾ ليلي</button><button class="sm2" id="cx">إغلاق</button></div>';document.body.appendChild(md);
let cardArgs=null,cardTheme='light',cardBlob=null;
function wrap(ctx,t,w){const words=t.split(/\s+/),lines=[];let l='';for(const x of words){const tt=l?l+' '+x:x;if(ctx.measureText(tt).width>w&&l){lines.push(l);l=x}else l=tt}if(l)lines.push(l);return lines}
async function render(text,title,src,theme){
 await document.fonts.load('40px "Scheherazade New"');await document.fonts.load('800 30px Cairo');await document.fonts.load('700 24px Cinzel');
 const W=1080,pad=110,iw=W-pad*2,c=document.createElement('canvas'),x=c.getContext('2d');c.width=W;c.height=100;
 let fs=54,lh=1.95,lines;x.direction='rtl';
 for(;fs>=30;fs-=2){x.font=fs+'px "Scheherazade New"';lines=wrap(x,text,iw-40);if(lines.length*fs*lh<=900)break}
 const bodyH=lines.length*fs*lh,H=Math.max(1350,Math.round(bodyH+520));c.height=H;
 const night=theme=='dark';
 const g=x.createLinearGradient(0,0,0,H);if(night){g.addColorStop(0,'#0e1c5e');g.addColorStop(.6,'#060d33');g.addColorStop(1,'#0a1626')}else{g.addColorStop(0,'#1f5fa8');g.addColorStop(.5,'#4a93d6');g.addColorStop(1,'#bfe0f8')}
 x.fillStyle=g;x.fillRect(0,0,W,H);
 if(night){for(let k=0;k<70;k++){x.fillStyle='rgba(255,255,255,'+(.25+(k%5)*.12)+')';x.beginPath();x.arc((k*173)%W,(k*97)%H,(k%4===0?2.4:1.4),0,7);x.fill()}}
 else{for(const [cx,cy,r] of [[200,180,120],[820,330,150],[300,H-260,140]]){const rg=x.createRadialGradient(cx,cy,10,cx,cy,r);rg.addColorStop(0,'rgba(255,255,255,.55)');rg.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=rg;x.fillRect(cx-r,cy-r,r*2,r*2)}}
 const cx0=60,cy0=70,cw=W-120,ch=H-140;
 const rr=(a,b,w,h,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()};
 rr(cx0,cy0,cw,ch,56);const cg=x.createLinearGradient(0,cy0,0,cy0+ch);if(night){cg.addColorStop(0,'rgba(23,46,78,.92)');cg.addColorStop(1,'rgba(13,28,50,.94)')}else{cg.addColorStop(0,'rgba(255,255,255,.88)');cg.addColorStop(1,'rgba(235,246,255,.8)')}
 x.shadowColor='rgba(0,20,60,.35)';x.shadowBlur=50;x.shadowOffsetY=20;x.fillStyle=cg;x.fill();x.shadowColor='transparent';
 x.lineWidth=2;x.strokeStyle=night?'rgba(255,224,120,.4)':'rgba(255,255,255,.95)';x.stroke();
 rr(cx0+22,cy0+22,cw-44,ch-44,42);x.lineWidth=3;x.strokeStyle='rgba(229,168,0,.75)';x.stroke();
 const ink=night?'#eaf2fb':'#0b2a4d',gold=night?'#f0d58a':'#c98f00';
 x.textAlign='center';x.direction='rtl';
 x.font='700 24px Cinzel';x.fillStyle=gold;x.direction='ltr';x.fillText('SAKINA',W/2,cy0+90);x.direction='rtl';
 const tg=x.createLinearGradient(0,cy0+110,0,cy0+190);tg.addColorStop(0,'#ffe58a');tg.addColorStop(1,'#e59a00');x.fillStyle=tg;x.font='900 44px Cairo';x.fillText(title.length>40?title.slice(0,40)+'...':title,W/2,cy0+175);
 x.strokeStyle='rgba(229,168,0,.6)';x.lineWidth=2;x.beginPath();x.moveTo(W/2-120,cy0+205);x.lineTo(W/2+120,cy0+205);x.stroke();
 x.fillStyle=ink;x.font=fs+'px "Scheherazade New"';x.textAlign='center';
 let y=cy0+250+fs*1.2;for(const l of lines){x.fillText(l,W/2,y);y+=fs*lh}
 x.font='600 24px Cairo';x.fillStyle=night?'#9fb4cc':'#4a6785';x.fillText('المصدر: '+src,W/2,cy0+ch-80,iw);
 x.font='700 20px Cinzel';x.fillStyle=gold;x.direction='ltr';x.fillText('SAKINA · THE NOBLE QURAN',W/2,cy0+ch-42);
 return new Promise(r=>c.toBlob(r,'image/png'));
}
async function cardModal(text,title,src,theme){cardArgs=[text,title,src];if(theme)cardTheme=theme;else cardTheme=B.dataset.theme;
 md.classList.add('on');$('ci').removeAttribute('src');$('cth').textContent=cardTheme=='dark'?'☀ نهاري':'☾ ليلي';
 cardBlob=await render(text,title,src,cardTheme);$('ci').src=URL.createObjectURL(cardBlob)}
window.cardModal=cardModal;
$('cth').onclick=()=>cardModal(...cardArgs,cardTheme=='dark'?'light':'dark');
$('cx').onclick=()=>md.classList.remove('on');
$('cdl').onclick=async()=>{if(!cardBlob)return;const f=new File([cardBlob],'sakina-card.png',{type:'image/png'});
 const a=document.createElement('a');a.href=URL.createObjectURL(cardBlob);a.download='sakina-card.png';document.body.appendChild(a);a.click();a.remove()};

/* ---------- wird ---------- */
mk('wird',`<div class="vh"><h2>الورد اليومي</h2></div><div id="wb"></div>`);
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const dayN=s=>Math.floor(new Date(s+'T00:00:00').getTime()/864e5);
function wst(){return L('wird',{days:30,pos:1,log:[],khatmas:0,ad:{}})}
function wird(){showView('wird','wird');const w=wst(),ppd=Math.ceil(604/w.days),t=today();const doneToday=w.log.includes(t);
 const a=Math.min(w.pos,604),b=Math.min(a+ppd-1,604),pa=PG[a-1],pb=PG[b-1];
 const streak=(()=>{let n=0,d=dayN(t);if(!w.log.includes(t))d--;while(w.log.includes(new Date((d)*864e5+(new Date().getTimezoneOffset()*6e4)).toISOString?false:false)){}
  const set=new Set(w.log.map(dayN));let c=0;while(set.has(d)){c++;d--}return c})();
 const ad=w.ad[t]||{};
 $('wb').innerHTML=`<div class="card vcard" style="margin-top:6px"><div class="lab">ورد اليوم</div><div class="big">صفحة ${AR(a)} ← ${AR(b)}</div><div class="sb" style="color:var(--mut)">من سورة ${Q[pa[0]-1].a} آية ${AR(pa[1])} إلى صفحة ${AR(b)} (${AR(ppd)} صفحات يوميًا)</div><div class="prog"><i style="width:${Math.min(100,(w.pos-1)/604*100)}%"></i></div><div class="sb" style="color:var(--mut)">أتممت ${AR(Math.min(w.pos-1,604))} من ٦٠٤ صفحة · ختمات: ${AR(w.khatmas)}</div><div class="row" style="justify-content:center;margin-top:14px;display:flex;gap:8px;flex-wrap:wrap"><button class="gbtn sm" id="wr">اقرأ الآن</button><button class="gbtn sm" id="wd" ${doneToday?'disabled style="opacity:.5"':''}>${doneToday?'تم ورد اليوم ✓':'تم الورد'}</button></div></div>
<div class="stats card"><div><b>${AR(streak)}</b><small>أيام متتالية</small></div><div><b>${AR(w.log.length)}</b><small>أيام الورد</small></div><div><b>${AR(w.days)}</b><small>ختمة في ... يوم</small></div></div>
<div class="card" style="padding:14px"><div class="sect" style="margin:0 0 6px"><b>الخطة</b></div><div class="field"><select id="wdays">${[7,10,15,20,30,45,60,90].map(n=>`<option value="${n}" ${n==w.days?'selected':''}>ختمة كل ${n} يوم${n==30?' (شهر)':''}</option>`).join('')}</select><button class="sm2" id="wreset">ابدأ من الأول</button></div></div>
<div class="card" style="padding:14px;margin-top:12px"><div class="sect" style="margin:0 0 6px"><b>ورد الأذكار اليوم</b></div><div class="chips" style="flex-wrap:wrap">${[[1,'الصباح والمساء'],[2,'النوم'],[27,'بعد الصلاة']].map(([i,n])=>`<button class="chip ${ad[i]?'gold':''}" data-adt="${i}">${ad[i]?'✓ ':''}${n}</button>`).join('')}</div><div class="sb" style="color:var(--mut)">اضغط لتعليم الذكر كمنتهٍ. افتح الباب من قسم الأذكار.</div></div>`;
 $('wr').onclick=()=>open_(pa[0],pa[1]);
 $('wd').onclick=()=>{if(doneToday)return;const w=wst();w.log.push(t);w.pos+=ppd;if(w.pos>604){w.pos=1;w.khatmas++}S('wird',w);wird()};
 $('wdays').onchange=()=>{const w=wst();w.days=+$('wdays').value;S('wird',w);wird()};
 $('wreset').onclick=()=>{if(confirm('البدء من الصفحة الأولى؟')){const w=wst();w.pos=1;S('wird',w);wird()}};
 document.querySelectorAll('[data-adt]').forEach(b=>b.onclick=()=>{const w=wst(),t=today();w.ad[t]=w.ad[t]||{};w.ad[t][b.dataset.adt]=!w.ad[t][b.dataset.adt];S('wird',w);wird()})}

/* ---------- prayer times ---------- */
mk('pray',`<div class="vh"><h2>مواقيت الصلاة والقبلة</h2></div><div class="card" style="padding:14px"><div class="field"><select id="pcity"></select><button class="sm2" id="ploc">📍 موقعي</button></div><div id="pb"></div></div><div class="foot">طريقة الحساب: الهيئة المصرية العامة للمساحة (فجر ١٩٫٥° · عشاء ١٧٫٥°) · البيانات عبر Aladhan API (aladhan.com)</div>`);
const CITIES=[['بورسعيد',31.2565,32.2841],['القاهرة',30.0444,31.2357],['الإسكندرية',31.2001,29.9187],['الجيزة',30.0131,31.2089],['السويس',29.9668,32.5498],['الإسماعيلية',30.5965,32.2715],['المنصورة',31.0409,31.3785],['طنطا',30.7865,31.0004],['أسيوط',27.1783,31.1859],['الأقصر',25.6872,32.6396],['أسوان',24.0889,32.8998]];
$('pcity').innerHTML=CITIES.map((c,i)=>`<option value="${i}">${c[0]}</option>`).join('');$('pcity').value=L('pcity',0);
const AN={Fajr:'الفجر',Sunrise:'الشروق',Dhuhr:'الظهر',Asr:'العصر',Maghrib:'المغرب',Isha:'العشاء'};
const t12=s=>{let [h,m]=s.split(' ')[0].split(':').map(Number);const ap=h>=12?'م':'ص';h=h%12||12;return AR(h)+':'+AR(String(m).padStart(2,'0'))+' '+ap};
async function prayer(lat,lon,label){const d=new Date(),ds=String(d.getDate()).padStart(2,'0')+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+d.getFullYear();$('pb').textContent='جارٍ التحميل...';
 try{const [r,q]=await Promise.all([fetch(`https://api.aladhan.com/v1/timings/${ds}?latitude=${lat}&longitude=${lon}&method=5`).then(x=>x.json()),fetch(`https://api.aladhan.com/v1/qibla/${lat}/${lon}`).then(x=>x.json())]);
  const T=r.data.timings,now=d.getHours()*60+d.getMinutes();let nx=null;for(const k of Object.keys(AN)){const [h,m]=T[k].split(':').map(Number);if(h*60+m>now&&!nx)nx=k}
  $('pb').innerHTML=`<div class="sb" style="margin-bottom:8px;color:var(--mut)">${label} · ${r.data.date.readable} · ${r.data.date.hijri.day} ${r.data.date.hijri.month.ar} ${r.data.date.hijri.year} هـ</div><div class="pt">${Object.keys(AN).map(k=>`<div class="card ${k==nx?'nx':''}"><b>${AN[k]}${k==nx?' (القادمة)':''}</b><span>${t12(T[k])}</span></div>`).join('')}</div><div class="card" style="padding:14px;margin-top:12px;text-align:center"><b style="color:var(--dn2)">اتجاه القبلة</b><div class="big">${AR(Math.round(q.data.direction))}° من الشمال (في اتجاه عقارب الساعة)</div><div style="width:120px;height:120px;margin:10px auto;border-radius:50%;border:2px solid var(--gold);position:relative"><div style="position:absolute;left:50%;top:50%;width:4px;height:52px;background:linear-gradient(#ffc933,transparent);transform-origin:50% 0;transform:translateX(-50%) rotate(${180+q.data.direction}deg);border-radius:4px"></div><span style="position:absolute;top:2px;left:50%;transform:translateX(-50%);font-size:11px;color:var(--mut)">N</span></div></div>`}
 catch(e){$('pb').textContent='تعذر تحميل المواقيت، تأكد من الاتصال.'}}
function pray(){showView('pray','more');const c=CITIES[$('pcity').value];prayer(c[1],c[2],c[0])}
$('pcity').onchange=()=>{S('pcity',$('pcity').value);pray()};
$('ploc').onclick=()=>{navigator.geolocation?navigator.geolocation.getCurrentPosition(p=>prayer(p.coords.latitude,p.coords.longitude,'موقعك الحالي'),()=>{$('pb').textContent='لم يتم السماح بتحديد الموقع، اختر مدينة.'}):0};

/* ---------- dock ---------- */
const dock=document.querySelector('.dock'),I=p=>`<svg viewBox="0 0 24 24"><path d="${p}"/></svg>`;
dock.innerHTML=`<button data-d="home" class="on">${I("M12 3 2 12h3v8h5v-5h4v5h5v-8h3z")}<span>الرئيسية</span></button>
<button data-d="read">${I("M4 4h7a2 2 0 0 1 2 2v14a3 3 0 0 0-3-2H4zM20 4h-7v14a3 3 0 0 1 3-2h4z")}<span>المصحف</span></button>
<button data-d="adhkar">${I("M12 2l2.4 6.6L21 9l-5 4.4L17.5 20 12 16.5 6.5 20 8 13.4 3 9l6.6-.4z")}<span>الأذكار</span></button>
<button data-d="wird">${I("M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 16H5V10h14zM9.5 18.5 6.8 15.8l1.4-1.4 1.3 1.3 3.5-3.5 1.4 1.4z")}<span>الورد</span></button>
<button data-d="more">${I("M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z")}<span>المزيد</span></button>`;
const mm=document.createElement('div');mm.className='sheet';mm.id='msheet';mm.innerHTML='<div class="sh1"><b>المزيد</b><button class="x" id="mx">✕</button></div><div class="menu" style="padding:6px 16px calc(18px + env(safe-area-inset-bottom))"><button data-m="listen"><span class="mi"><svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 0 0-9 9v6a3 3 0 0 0 3 3h1v-8H5v-1a7 7 0 0 1 14 0v1h-2v8h1a3 3 0 0 0 3-3v-6a9 9 0 0 0-9-9z"/></svg></span><span>الاستماع للقرآن<small>قراء متعددون</small></span></button><button data-m="qsearch"><span class="mi"><svg viewBox="0 0 24 24"><path d="M15.5 14h-.8l-.3-.3A6.5 6.5 0 1 0 14 15.5l.3.3v.8l5 5 1.5-1.5zm-6 0a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9z"/></svg></span><span>البحث في القرآن<small>كل الآيات، بدون تشكيل</small></span></button><button data-m="qnav"><span class="mi"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4 5-2 6-6 2 2-6z"/></svg></span><span>الأجزاء والأحزاب والصفحات<small>تنقّل في المصحف</small></span></button><button data-m="mem"><span class="mi"><svg viewBox="0 0 24 24"><path d="M12 3 1 9l11 6 9-4.9V17h2V9zM5 13.2v4L12 21l7-3.8v-4L12 17z"/></svg></span><span>معين الحفظ<small>تكرار الآيات بصوت قارئ</small></span></button><button data-m="asma"><span class="mi"><svg viewBox="0 0 24 24"><path d="M12 2l2.4 6.6L21 9l-5 4.4L17.5 20 12 16.5 6.5 20 8 13.4 3 9l6.6-.4z"/></svg></span><span>أسماء الله الحسنى<small>٩٩ اسمًا</small></span></button><button data-m="tasbih"><span class="mi"><svg viewBox="0 0 24 24"><path d="M12 2a4 4 0 0 0-4 4c0 2 1.5 3 1.5 5S8 13 8 15a4 4 0 0 0 8 0c0-2-1.5-3-1.5-4S16 8 16 6a4 4 0 0 0-4-4zm0 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm0 12a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/></svg></span><span>المسبحة<small>عدّاد التسبيح</small></span></button><button data-m="hijri"><span class="mi"><svg viewBox="0 0 24 24"><path d="M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 16H5V10h14z"/></svg></span><span>التقويم الهجري<small>والمناسبات</small></span></button><button data-m="ibt"><span class="mi"><svg viewBox="0 0 24 24"><path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11z"/></svg></span><span>الابتهالات والأناشيد<small>تشغيل من المصدر · بدون موسيقى</small></span></button><button data-m="hadith"><span class="mi"><svg viewBox="0 0 24 24"><path d="M6 2h9l5 5v15H6zm8 1.5V8h4.5zM8 12h8v1.5H8zm0 3h8v1.5H8z"/></svg></span><span>الأحاديث النبوية<small>الكتب الستة والموطأ والأربعون</small></span></button><button data-m="bm"><span class="mi"><svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4z"/></svg></span><span>العلامات<small>الآيات المحفوظة</small></span></button><button data-m="pray"><span class="mi"><svg viewBox="0 0 24 24"><path d="M12 2 4 7v2h16V7zM5 10v8H3v2h18v-2h-2v-8h-2v8h-3v-8h-2v8h-2v-8H9v8H7v-8z"/></svg></span><span>مواقيت الصلاة والقبلة<small>الهيئة المصرية العامة للمساحة</small></span></button></div>';document.body.appendChild(mm);
const closeM=()=>{mm.classList.remove('on');$('shade').classList.remove('on')};
$('mx').onclick=closeM;
mm.onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;closeM();const m=b.dataset.m;if(m=='listen')$('player').classList.add('on');else if(m=='bm')home('bm');else if(m=='pray')pray();else if(m=='hadith')hadith();else if(window[m]&&['qsearch','qnav','mem','asma','tasbih','hijri','ibt'].includes(m))window[m]()};
dock.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset.d;
 if(d=='home')home();else if(d=='read'){hideX();const l=L('last',[1,1]);open_(l[0],l[1])}
 else if(d=='adhkar')showView('adhkar','adhkar');else if(d=='wird')wird();
 else if(d=='more'){mm.classList.add('on');$('shade').classList.add('on')}};
$('shade').addEventListener('click',closeM);
if(location.hash=='#adhkar')showView('adhkar','adhkar');

/* ---------- hadith ---------- */
const HSRC='مصدر النص: مجموعة hadith-api (github.com/fawazahmed0/hadith-api) للكتب التسعة، وAhmedBaset/hadith-json لرياض الصالحين وبلوغ المرام والأدب المفرد والشمائل والمشكاة، كلاهما عن موقع sunnah.com. الأبواب بترتيب الكتاب نفسه كما وردت في المصدر. عناوين الكتب بالعربية من AhmedBaset/hadith-json (عن sunnah.com). الدرجات منسوبة لأصحابها.';
let HB=null,HC=null,HL=[],hShown=0;
function loadHD(){return window.HD?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='hadith/index.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
mk('hadith',`<div class="vh"><h2>الأحاديث النبوية</h2></div><div class="grid" id="hbk"><p style="padding:20px;color:var(--mut)">جارٍ التحميل...</p></div><div class="foot">${HSRC}</div>`);
mk('hbook',`<div class="vh"><button class="sm2" id="hb1">→ رجوع</button><h2 id="hbt"></h2></div><div class="card search"><span>🔍</span><input id="hbq" placeholder="ابحث في أبواب الكتاب (بالعربية أو الإنجليزية)" autocomplete="off"></div><div class="grid" id="hsc"></div><div class="foot">${HSRC}</div>`);
mk('hlist',`<div class="vh"><button class="sm2" id="hl1">→ رجوع</button><h2 id="hlt" style="font-size:17px"></h2></div><div class="card search"><span>🔍</span><input id="hlq" placeholder="ابحث برقم الحديث أو بكلمة من نصه" autocomplete="off"></div><div id="hll"></div><div class="foot">${HSRC}</div>`);
function hadith(){showView('hadith','more');loadHD().then(()=>{$('hbk').innerHTML=HD.map(b=>`<div class="s card" data-hb="${b.k}"><div class="no"><span>${AR(b.c)}</span></div><div><div class="nm" style="font-size:19px;font-family:Cairo">${b.n}</div><div class="sb">${b.a} · ${b.s.length>1?AR(b.s.length)+" كتابًا":"كتاب واحد"}</div></div></div>`).join('')}).catch(()=>{$('hbk').textContent='تعذر التحميل، تأكد من الاتصال.'})}
function hbook(k){HB=HD.find(b=>b.k==k);showView('hbook','more');$('hbt').textContent=HB.n;$('hbq').value='';hsc()}
function hsc(){const q=$('hbq').value.trim().toLowerCase();$('hsc').innerHTML=HB.s.slice().sort((a,b)=>a[0]-b[0]).filter(x=>!q||(x[1].toLowerCase().includes(q)||normA(x[3]||'').includes(normA(q)))||String(x[0])==q).map(x=>`<div class="s card" data-hs="${x[0]}"><div class="no"><span>${AR(x[0])}</span></div><div><div class="nm" style="font-size:19px;font-family:Cairo">${x[3]||x[1]}</div><div class="sb"><span style="direction:ltr;unicode-bidi:embed">${x[3]&&x[3]!=x[1]?x[1]+' · ':''}</span>${AR(x[2])} حديثًا</div></div></div>`).join('')||'<p style="padding:20px;color:var(--mut)">لا نتائج. أسماء الأبواب في المصدر بالإنجليزية.</p>'}
function hsec(s){HC=HB.s.find(x=>x[0]==s);showView('hlist','more');$('hlt').textContent=HB.n+' · '+(HC[3]||HC[1]);$('hll').textContent='جارٍ التحميل...';$('hlq').value='';
 fetch('hadith/'+HB.k+'/'+s+'.json').then(r=>r.json()).then(a=>{HL=a;hShown=0;hrender()}).catch(()=>{$('hll').textContent='تعذر التحميل، تأكد من الاتصال.'})}
function hrender(more){const q=normA($('hlq').value.trim());let L=HL;if(q)L=HL.filter(h=>String(h[0])==q||normA(h[1]).includes(q));if(!more)hShown=0;const n=Math.min(L.length,hShown+40);
 const part=L.slice(hShown,n).map(h=>{const gr=h[2].length?'<div class="gr">'+h[2].map(g=>`<span>${g[0]}: <b>${g[1]}</b></span>`).join('')+'</div>':'';return `<div class="card dk" data-hn="${h[0]}"><div class="hno">حديث رقم ${AR(h[0])}</div><div class="tx hx">${h[1]}</div>${gr}<div class="row"><button class="sm2" data-hcard="${h[0]}">🖼 تحميل كبطاقة</button><button class="sm2" data-hcopy="${h[0]}">نسخ</button></div><div class="srcl">${HB.n} · ${HB.a} · ${HC[3]||HC[1]} · رقم ${AR(h[0])}</div></div>`}).join('');
 if(!more)$('hll').innerHTML='';$('hll').insertAdjacentHTML('beforeend',part);hShown=n;
 const old=document.getElementById('hmore');if(old)old.remove();
 if(n<L.length)$('hll').insertAdjacentHTML('beforeend',`<button class="sm2" id="hmore" style="display:block;margin:10px auto">عرض المزيد (${AR(L.length-n)})</button>`);else if(!L.length)$('hll').textContent='لا نتائج.'}
function hfind(n){return HL.find(h=>String(h[0])==n)}
document.addEventListener('click',e=>{const t=e.target;let x;
 if(x=t.closest('[data-hb]')){hbook(x.dataset.hb);return}
 if(x=t.closest('[data-hs]')){hsec(+x.dataset.hs);return}
 if(t.closest('#hb1')){hadith();return}
 if(t.closest('#hl1')){showView('hbook','more');return}
 if(t.closest('#hmore')){hrender(true);return}
 if(x=t.closest('[data-hcopy]')){const h=hfind(x.dataset.hcopy);navigator.clipboard&&navigator.clipboard.writeText(h[1]+'\n\n— '+HB.n+' · '+HB.a+' · رقم '+AR(h[0])+(h[2].length?'\n'+h[2].map(g=>g[0]+': '+g[1]).join(' | '):''));x.textContent='تم النسخ';setTimeout(()=>x.textContent='نسخ',1200);return}
 if(x=t.closest('[data-hcard]')){const h=hfind(x.dataset.hcard);cardModal(h[1],HB.n+' · رقم '+AR(h[0]),HB.n+' · '+HB.a+(h[2].length?' · '+h[2][0][0]+': '+h[2][0][1]:'')+' · hadith-api');return}
});
$('hbq').oninput=hsc;$('hlq').oninput=()=>hrender(false);
window.hadith=hadith;window.hbook=hbook;window.hsec=hsec;
if(location.hash=='#hadith')hadith();

/* ---------- batch 2: search, nav, asma, tasbih, hijri, memorize ---------- */
const LS=(u)=>new Promise((ok,no)=>{if(document.querySelector('script[src="'+u+'"]'))return ok();const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.head.appendChild(s)});
const SN=n=>Q[n-1].a;
/* global search */
mk('qsearch',`<div class="vh"><h2>البحث في القرآن</h2></div><div class="card search"><span>🔍</span><input id="qsi" placeholder="اكتب كلمة أو جزءًا من آية" autocomplete="off"></div><div id="qsr"></div><div class="foot">نص المصحف: Tanzil (رواية حفص، الرسم العثماني) · البحث يتجاهل التشكيل</div>`);
function qs(){const q=normA($('qsi').value.trim());if(q.length<2){$('qsr').innerHTML='<p style="padding:20px;color:var(--mut)">اكتب حرفين على الأقل</p>';return}
 const r=[];let tot=0;for(let n=1;n<=114;n++){const v=Q[n-1].v;for(let i=0;i<v.length;i++){if(normA(v[i]).includes(q)){tot++;if(r.length<60)r.push([n,i+1,v[i]])}}}
 const hl=t=>t;$('qsr').innerHTML=`<p style="padding:6px 4px;color:var(--mut)">${AR(tot)} آية${tot>60?' (يظهر أول ٦٠)':''}</p>`+r.map(([n,i,t])=>`<div class="card sr" data-qn="${n}" data-qi="${i}"><div class="tx" style="font-family:'Scheherazade New',serif;font-size:24px;line-height:2.1">${t}</div><div class="srcl">سورة ${SN(n)} · آية ${AR(i)}</div></div>`).join('')}
let qt;$('qsi').oninput=()=>{clearTimeout(qt);qt=setTimeout(qs,250)};
/* navigation juz / hizb / page */
mk('qnav',`<div class="vh"><h2>الأجزاء والأحزاب والصفحات</h2></div><div class="chips"><button class="chip gold" data-nv="juz">الأجزاء</button><button class="chip" data-nv="hizb">أرباع الحزب</button><button class="chip" data-nv="page">الصفحات</button></div><div class="grid" id="nvg"></div><div class="foot">التقسيم: مصحف المدينة النبوية (٦٠٤ صفحة، ٣٠ جزءًا، ٢٤٠ ربع حزب) · البيانات من api.alquran.cloud</div>`);
let nvm='juz';
function nv(m){nvm=m||nvm;document.querySelectorAll('[data-nv]').forEach(b=>b.classList.toggle('gold',b.dataset.nv==nvm));LS('nav.js').then(()=>{let L;
 if(nvm=='juz')L=NAV.juz.map((r,i)=>['الجزء '+AR(i+1),r,i+1]);else if(nvm=='hizb')L=NAV.hizb.map((r,i)=>['الحزب '+AR(Math.floor(i/4)+1)+' · '+['','ربع','نصف','ثلاثة أرباع'][i%4]||'',r].map((x,j)=>j==0?(i%4==0?'بداية الحزب '+AR(i/4+1):['','الربع الأول','النصف','ثلاثة الأرباع'][i%4]+' من الحزب '+AR(Math.floor(i/4)+1)):x));else L=PG.map((r,i)=>['صفحة '+AR(i+1),r,i+1]);
 $('nvg').innerHTML=L.map(([t,r,ix],j)=>`<div class="s card" data-go="${r[0]}:${r[1]}"><div class="no"><span>${AR(ix||j+1)}</span></div><div><div class="nm" style="font-size:18px;font-family:Cairo">${t}</div><div class="sb">${SN(r[0])} · آية ${AR(r[1])}</div></div></div>`).join('')})}
/* asma */
mk('asma',`<div class="vh"><h2>أسماء الله الحسنى</h2></div><div class="card search"><span>🔍</span><input id="asq" placeholder="ابحث بالاسم أو المعنى" autocomplete="off"></div><div class="grid" id="asg"></div><div class="foot">الأسماء التسعة والتسعون: بيانات Aladhan API (aladhan.com) · المعنى الإنجليزي كما ورد في المصدر · لا نضيف شرحًا من عندنا</div>`);
function asma(){LS('asma.js').then(()=>{const q=normA($('asq').value.trim()).toLowerCase();$('asg').innerHTML=ASMA.filter(x=>!q||normA(x[1]).includes(q)||x[2].toLowerCase().includes(q)||x[3].toLowerCase().includes(q)).map(x=>`<div class="s card"><div class="no"><span>${AR(x[0])}</span></div><div><div class="nm" style="font-size:24px;font-family:'Scheherazade New',serif">${x[1]}</div><div class="sb" style="direction:ltr;text-align:right">${x[2]} · ${x[3]}</div></div></div>`).join('')})}
$('asq').oninput=asma;
/* tasbih */
mk('tasbih',`<div class="vh"><h2>المسبحة</h2></div><div class="card" style="padding:18px;text-align:center"><div class="chips" id="tsc"></div><div id="tsx" style="font-family:'Scheherazade New',serif;font-size:30px;color:var(--dn);margin:6px 0"></div><button id="tsb" class="cnt" style="font-family:Cairo,sans-serif;width:190px;height:190px;border-radius:50%;font-size:56px;margin:8px auto;display:flex;align-items:center;justify-content:center;flex-direction:column"><span id="tsn">٠</span><small id="tst" style="font-size:14px"></small></button><div class="row" style="justify-content:center"><button class="sm2" id="tsr">تصفير</button><button class="sm2" id="tsg">الهدف: <b id="tsgv"></b></button></div><div style="margin-top:10px;color:var(--mut);font-size:13px">إجمالي اليوم: <b id="tsd">٠</b></div></div><div class="foot">صيغ التسبيح من حصن المسلم (د. سعيد القحطاني) · العدّاد للتذكير فقط، محفوظ على جهازك</div>`);
const TS=[['سُبْحَانَ اللَّهِ',33],['الْحَمْدُ لِلَّهِ',33],['اللَّهُ أَكْبَرُ',34],['سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',100],['سُبْحَانَ اللَّهِ الْعَظِيمِ',100],['لَا إِلَهَ إِلَّا اللَّهُ',100],['أَسْتَغْفِرُ اللَّهَ',100],['لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',100],['اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ',100]];
let tsi=+(localStorage.getItem('sk_tsi')||0),tsn=0;const tday=()=>{const k='sk_tsd_'+new Date().toDateString();return +(localStorage.getItem(k)||0)};
function tasbih(){showView('tasbih','more');tsr()}
function tsr(){const t=TS[tsi];$('tsc').innerHTML=TS.map((x,i)=>`<button class="chip ${i==tsi?'gold':''}" data-ts="${i}">${x[0].replace(/[\u064B-\u0652]/g,'')}</button>`).join('');$('tsx').textContent=t[0];$('tsgv').textContent=AR(t[1]);$('tsn').textContent=String(tsn);$('tst').textContent='من '+AR(t[1]);$('tsd').textContent=AR(tday())}
$('tsb').onclick=()=>{tsn++;const t=TS[tsi];if(navigator.vibrate)navigator.vibrate(tsn==t[1]?[40,40,40]:8);localStorage.setItem('sk_tsd_'+new Date().toDateString(),tday()+1);if(tsn>t[1])tsn=1;tsr()};
$('tsr').onclick=()=>{tsn=0;tsr()};
$('tsc').onclick=e=>{const b=e.target.closest('[data-ts]');if(!b)return;tsi=+b.dataset.ts;localStorage.setItem('sk_tsi',tsi);tsn=0;tsr()};
/* hijri calendar */
mk('hijri',`<div class="vh"><h2>التقويم الهجري</h2></div><div class="card" style="padding:14px"><div id="hjt" style="text-align:center;font-weight:900;font-size:20px;color:var(--dn)"></div><div id="hjd" style="text-align:center;color:var(--mut);margin-bottom:8px"></div><div class="field" style="justify-content:center"><button class="sm2" id="hjp">→ الشهر السابق</button><button class="sm2" id="hjn">الشهر التالي ←</button></div><div id="hjg" style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center"></div></div><div class="card" style="padding:14px;margin-top:10px" id="hjo"></div><div class="foot">التقويم: أم القرى (محرك التقويم في المتصفح). قد يختلف يوم الشهر عن الرؤية الرسمية في مصر بيومٍ واحد · المناسبات: بيانات Aladhan (specialDays)</div>`);
const HF=new Intl.DateTimeFormat('ar-EG-u-ca-islamic-umalqura-nu-arab',{day:'numeric',month:'long',year:'numeric'}),HP=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{day:'numeric',month:'numeric',year:'numeric'});
const hp=d=>{const o={};HP.formatToParts(d).forEach(p=>o[p.type]=+p.value);return o};
const OCC=[[1,1,'رأس السنة الهجرية'],[1,10,'يوم عاشوراء'],[3,12,'المولد النبوي (Mawlid al-Nabi)'],[7,27,'ليلة الإسراء والمعراج'],[8,15,'ليلة النصف من شعبان'],[9,1,'أول رمضان'],[9,27,'ليلة القدر (إحدى الليالي الوترية، منها ٢٧)'],[10,1,'عيد الفطر'],[12,9,'يوم عرفة'],[12,10,'عيد الأضحى']];
let hjo=0;
function hijri(){showView('hijri','more');hjr()}
function hjr(){const now=new Date(),t=hp(now);let m=t.month+hjo,y=t.year;while(m>12){m-=12;y++}while(m<1){m+=12;y--}
 let d=new Date(now);d.setDate(d.getDate()-(t.day-1));let g=0;while(g++<400){let q=hp(d);if(q.month==m&&q.year==y&&q.day==1)break;d.setDate(d.getDate()+(((y-q.year)*12+m-q.month)>0?1:-1)*Math.max(1,Math.abs(((y-q.year)*12+m-q.month))>1?20:1))}
 const first=new Date(d);const days=[];let c=new Date(first);while(hp(c).month==m){days.push(new Date(c));c.setDate(c.getDate()+1)}
 $('hjt').textContent=HF.formatToParts(first).filter(p=>p.type=='month'||p.type=='year').map(p=>p.value).join(' ');$('hjd').textContent='اليوم: '+HF.format(now)+' · '+now.toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
 const wd=['أحد','إثنين','ثلاثاء','أربعاء','خميس','جمعة','سبت'];let h=wd.map(x=>`<div style="font-size:11px;color:var(--mut)">${x}</div>`).join('');h+='<div></div>'.repeat(first.getDay());
 h+=days.map(x=>{const o=hp(x),isT=x.toDateString()==now.toDateString(),oc=OCC.find(r=>r[0]==m&&r[1]==o.day);return `<div style="padding:8px 0;border-radius:10px;${isT?'background:linear-gradient(135deg,#f2b400,#ffe58a);color:#2a1d04;font-weight:900':oc?'outline:2px solid var(--gold2,#c99a00)':'background:var(--glass)'}"><div style="font-weight:800">${AR(o.day)}</div><div style="font-size:10px;color:${isT?'#2a1d04':'var(--mut)'}">${x.getDate()}</div></div>`}).join('');$('hjg').innerHTML=h;
 $('hjo').innerHTML='<b>مناسبات هذا الشهر</b>'+(OCC.filter(r=>r[0]==m).map(r=>`<div style="padding:6px 0;border-top:1px dashed var(--line)">${AR(r[1])} ${new Intl.DateTimeFormat('ar-u-ca-islamic-umalqura',{month:'long'}).format(first)} · ${r[2]}</div>`).join('')||'<div style="color:var(--mut);padding-top:6px">لا مناسبات كبرى</div>')}
$('hjp').onclick=()=>{hjo--;hjr()};$('hjn').onclick=()=>{hjo++;hjr()};
/* memorization helper */
mk('mem',`<div class="vh"><h2>معين الحفظ</h2></div><div class="card" style="padding:14px"><div class="field"><select id="mus"></select><select id="mur"><option value="ar.alafasy">مشاري العفاسي</option><option value="ar.husary">محمود خليل الحصري</option><option value="ar.minshawi">محمد صديق المنشاوي</option></select></div><div class="field"><label>من آية <input id="muf" type="number" min="1" value="1"></label><label>إلى آية <input id="mut" type="number" min="1" value="3"></label></div><div class="field"><label>تكرار كل آية <input id="mue" type="number" min="1" max="20" value="3"></label><label>تكرار المقطع <input id="mum" type="number" min="1" max="20" value="2"></label></div><div class="row"><button class="sm2 gold" id="mup">▶ ابدأ</button><button class="sm2" id="mus2">■ إيقاف</button><label style="margin-inline-start:auto"><input type="checkbox" id="muh"> إخفاء النص</label></div><div id="mus3" style="margin:8px 0;color:var(--mut)"></div><div id="mut2"></div></div><div class="foot">النص: Tanzil · الصوت: cdn.islamic.network (EveryAyah/Islamic Network) برواية حفص</div>`);
$('mus').innerHTML=Q.map((s,i)=>`<option value="${i+1}">${AR(i+1)}. ${s.a}</option>`).join('');
const gAyah=(n,i)=>{let g=0;for(let k=0;k<n-1;k++)g+=Q[k].v.length;return g+i};
const mA=new Audio();let mRun=0;
$('mus').onchange=()=>{$('muf').value=1;$('mut').value=Math.min(3,Q[$('mus').value-1].v.length)};
function muShow(n,f,t,cur){$('mut2').innerHTML=Q[n-1].v.slice(f-1,t).map((v,k)=>`<div style="padding:6px 8px;border-radius:12px;margin:4px 0;${f+k==cur?'background:rgba(242,180,0,.28)':''}"><span style="font-family:'Scheherazade New',serif;font-size:26px;line-height:2;${$('muh').checked&&f+k!=cur?'filter:blur(8px)':''}">${v}</span> <small>﴿${AR(f+k)}﴾</small></div>`).join('')}
async function muPlay(){const id=++mRun,n=+$('mus').value,len=Q[n-1].v.length;let f=Math.max(1,Math.min(len,+$('muf').value)),t=Math.max(f,Math.min(len,+$('mut').value)),e=+$('mue').value,m=+$('mum').value,r=$('mur').value;
 for(let a=1;a<=m;a++)for(let i=f;i<=t;i++)for(let b=1;b<=e;b++){if(id!=mRun)return;muShow(n,f,t,i);$('mus3').textContent='آية '+AR(i)+' · مرة '+AR(b)+'/'+AR(e)+' · المقطع '+AR(a)+'/'+AR(m);mA.src='https://cdn.islamic.network/quran/audio/128/'+r+'/'+gAyah(n,i)+'.mp3';try{await mA.play()}catch(x){$('mus3').textContent='تعذر تشغيل الصوت';return}await new Promise(ok=>{mA.onended=ok;mA.onerror=ok})}
 $('mus3').textContent='انتهى التكرار ✓'}
$('mup').onclick=muPlay;$('mus2').onclick=()=>{mRun++;mA.pause();$('mus3').textContent='توقف'};$('muh').onchange=()=>muShow(+$('mus').value,+$('muf').value,+$('mut').value,0);
/* routing */
document.addEventListener('click',e=>{const t=e.target;let x;
 if(x=t.closest('[data-qn]')){hideX();open_(+x.dataset.qn,+x.dataset.qi);return}
 if(x=t.closest('[data-nv]')){nv(x.dataset.nv);return}
 if(x=t.closest('#nvg [data-go]')){const [n,i]=x.dataset.go.split(':');hideX();open_(+n,+i);return}
});
window.qsearch=()=>{showView('qsearch','more');setTimeout(()=>$('qsi').focus(),50)};window.qnav=()=>{showView('qnav','more');nv('juz')};window.asma=()=>{showView('asma','more');asma()};window.tasbih=tasbih;window.hijri=hijri;window.mem=()=>{showView('mem','more')};
const _hm={hash:'#',search:qsearch,nav:qnav,asma:asma,tasbih:tasbih,hijri:hijri,mem:window.mem};const hh=location.hash.slice(1);if(_hm[hh]&&hh!='hash')window[hh=='search'?'qsearch':hh=='nav'?'qnav':hh]();

/* ---------- ibtihalat & anasheed (embeds only, no hosting) ---------- */
const IB=[
 ['ابتهالات','نصر الدين طوبار','ابتهالات ودعاء الشيخ نصر الدين طوبار (٨ ملفًا)','ia','20230916_20230916_0316','أرشيف الإنترنت · رفعه مستخدم','غير رسمي'],
 ['ابتهالات','نصر الدين طوبار','ابتهالات الفجر · نصر الدين طوبار','ia','tubar','أرشيف الإنترنت · رفعه مستخدم','غير رسمي'],
 ['ابتهالات','نصر الدين طوبار','يا مالك الملك · نصر الدين طوبار','ia','0-_-tiko-_-0_att_201608','أرشيف الإنترنت · رفعه مستخدم','غير رسمي'],
 ['ابتهالات','نصر الدين طوبار','شريط للشيخ نصر الدين طوبار','ia','alimahmod11_yahoo_20190313','أرشيف الإنترنت · رفعه مستخدم','غير رسمي'],
 ['ابتهالات','سيد النقشبندي','ابتهالات وتواشيح الشيخ سيد النقشبندي (١٧٧ ملفًا)','ia','Naqshabandee','أرشيف الإنترنت · رفعه مستخدم','غير رسمي'],
 ['ابتهالات','سيد النقشبندي','ابتهالات سيد النقشبندي (١٧٦ ملفًا)','ia','naqsh_202509','أرشيف الإنترنت · رفعه مستخدم','غير رسمي'],
 ['ابتهالات','سيد النقشبندي','سيد النقشبندي (٧٤ ملفًا)','ia','Sama3almelouk_yahoo_20160525','أرشيف الإنترنت · رفعه مستخدم، والصفحة تحمل علامة «الملكية العامة» من الرافع وهي غير مؤكدة','غير رسمي'],
 ['ابتهالات','سيد النقشبندي','ابتهالات الشيخ سيد النقشبندي (١٤ ملفًا)','ia','20240309_20240309_1714','أرشيف الإنترنت · رفعه مستخدم، والصفحة تحمل علامة «الملكية العامة» من الرافع وهي غير مؤكدة','غير رسمي'],
 ['ابتهالات','سيد النقشبندي','ابتهالات الشيخ سيد النقشبندي (مجموعة أخرى) (١٤ ملفًا)','ia','20230916_20230916_1551','أرشيف الإنترنت · رفعه مستخدم، والصفحة تحمل علامة «الملكية العامة» من الرافع وهي غير مؤكدة','غير رسمي'],
 ['ابتهالات','سيد النقشبندي','أجمل ابتهالات النقشبندي بصوت نقي (١٥ ملفًا)','ia','Naqshbandii','أرشيف الإنترنت · رفعه مستخدم','غير رسمي'],
 ['ابتهالات','سيد النقشبندي','الشيخ سيد النقشبندي · ابتهالات (٣ ملفًا)','ia','Sheikh-Sayed-Al-Naqshbandi-Ibtihalat','أرشيف الإنترنت · رفعه مستخدم','غير رسمي'],
 ['ابتهالات','سيد النقشبندي','ابتهال «مولاي» بدون موسيقى','ia','mwlay.naqshabandy','أرشيف الإنترنت · رفعه مستخدم','غير رسمي'],
 ['ابتهالات','طه الفشني','الشيخ طه الفشني · ابتهالات (٥٦ ملفًا)','ia','Sheikh-Taha-Al-Fashni-Ibtihalat','أرشيف الإنترنت · رفعه مستخدم','غير رسمي'],
 ['ابتهالات','طه الفشني','ابتهالات طه الفشني (١٩ ملفًا)','ia','taha-alfashni','أرشيف الإنترنت · رفعه مستخدم','غير رسمي'],
 ['ابتهالات','طه الفشني','ابتهالات الشيخ طه الفشني (٩ ملفًا)','ia','20230916_20230916_1609','أرشيف الإنترنت · رفعه مستخدم، والصفحة تحمل علامة «الملكية العامة» من الرافع وهي غير مؤكدة','غير رسمي'],
 ['ابتهالات','طه الفشني','ابتهالات الشيخ طه الفشني (مجموعة أخرى) (٩ ملفًا)','ia','20240309_20240309_1715','أرشيف الإنترنت · رفعه مستخدم، والصفحة تحمل علامة «الملكية العامة» من الرافع وهي غير مؤكدة','غير رسمي'],
 ['ابتهالات','محمد الطوخي','الشيخ محمد الطوخي · ابتهالات (٩٧ ملفًا)','ia','3baqera','أرشيف الإنترنت · رفعه مستخدم','غير رسمي'],
 ['ابتهالات','محمد الطوخي','ابتهالات الشيخ محمد الطوخي (١١ ملفًا)','ia','20240309_20240309_1713','أرشيف الإنترنت · رفعه مستخدم، والصفحة تحمل علامة «الملكية العامة» من الرافع وهي غير مؤكدة','غير رسمي'],
 ['ابتهالات','مبتهلون آخرون','الشيخ عبد السميع بيومي · ابتهالات (٣٢ ملفًا)','ia','Sheikh-Abdulsameem-Bayoumi-Ibtihalat','أرشيف الإنترنت · رفعه مستخدم','غير رسمي'],
 ['ابتهالات','مبتهلون آخرون','ابتهالات الشيخ محمد عمران (٨ ملفًا)','ia','20230916_20230916_0318','أرشيف الإنترنت · رفعه مستخدم، والصفحة تحمل علامة «الملكية العامة» من الرافع وهي غير مؤكدة','غير رسمي'],
 ['ابتهالات','مبتهلون آخرون','ابتهالات الشيخ عبد التواب البساتيني (١٠ ملفًا)','ia','20240309_20240309_1720','أرشيف الإنترنت · رفعه مستخدم، والصفحة تحمل علامة «الملكية العامة» من الرافع وهي غير مؤكدة','غير رسمي'],
 ['ابتهالات','مبتهلون آخرون','ابتهالات الشيخ علي الحسيني (٢٠ ملفًا)','ia','20230917_20230917_2041','أرشيف الإنترنت · رفعه مستخدم، والصفحة تحمل علامة «الملكية العامة» من الرافع وهي غير مؤكدة','غير رسمي'],
 ['ابتهالات','مبتهلون آخرون','ابتهالات كامل يوسف البهتيمي (١١ ملفًا)','ia','bahtimi_202509','أرشيف الإنترنت · رفعه مستخدم','غير رسمي'],
 ['ابتهالات','مبتهلون آخرون','ابتهالات نادرة (٤٥ ملفًا)','ia','Ebtihalet_uP_bY_mUSLEm','أرشيف الإنترنت · رفعه مستخدم','غير رسمي'],
 ['أناشيد (بدون موسيقى)','ماهر زين','أناشيد ماهر زين بدون موسيقى (٢٤ ملفًا)','ia','Maher_Zean_www.suratmp3.com','أرشيف الإنترنت · رفعه مستخدم · «بدون موسيقى» حسب وصف الرافع','غير رسمي'],
 ['أناشيد (بدون موسيقى)','ماهر زين','ماهر زين · ساعتان من الأناشيد الهادئة','ia','2HourMaherZein','أرشيف الإنترنت · رفعه مستخدم · «بدون موسيقى» حسب وصف الرافع','غير رسمي'],
 ['أناشيد (بدون موسيقى)','مشاري العفاسي','ألبومات مشاري العفاسي · أناشيد بدون موسيقى (١٠ ملفًا)','ia','rabieaaa2019_y42375457ahoo_Hd','أرشيف الإنترنت · رفعه مستخدم · «بدون موسيقى» حسب وصف الرافع','غير رسمي'],
 ['أناشيد (بدون موسيقى)','أناشيد هادئة ومتنوعة','٣ ساعات من الأناشيد الهادئة بدون موسيقى','ia','Anasheed180m','أرشيف الإنترنت · رفعه مستخدم · «بدون موسيقى» حسب وصف الرافع','غير رسمي'],
 ['أناشيد (بدون موسيقى)','أناشيد هادئة ومتنوعة','أناشيد بدون موسيقى (١١ ملفًا)','ia','Mesud','أرشيف الإنترنت · رفعه مستخدم · «بدون موسيقى» حسب وصف الرافع','غير رسمي'],
 ['أناشيد (بدون موسيقى)','أناشيد هادئة ومتنوعة','nasheed no music (٨٢ ملفًا)','ia','nasheednomusic','أرشيف الإنترنت · رفعه مستخدم · «no music» حسب وصف الرافع','غير رسمي'],
 ['أناشيد (بدون موسيقى)','أناشيد هادئة ومتنوعة','The Ultimate Nasheed Collection (NO MUSIC) (٥١ ملفًا)','ia','nasheedplaylist','أرشيف الإنترنت · رفعه مستخدم · «NO MUSIC» حسب وصف الرافع','غير رسمي'],
 ['أناشيد (بدون موسيقى)','أناشيد هادئة ومتنوعة','Al Asra Beautiful Nasheed (NO MUSIC)','ia','AlAsraBeautifulNasheedNoMusic','أرشيف الإنترنت · رفعه مستخدم · «NO MUSIC» حسب وصف الرافع','غير رسمي'],
 ['أناشيد (بدون موسيقى)','أناشيد هادئة ومتنوعة','99 Names Of Allah · nasheed without music','ia','99-names-of-allah-audio-nasheed-without-music','أرشيف الإنترنت · رفعه مستخدم · «without music» حسب وصف الرافع','غير رسمي'],
 ['أناشيد (بدون موسيقى)','أناشيد الأطفال','Nasheed for Children Without Music (1) (١١ ملفًا)','ia','nasheed-without-music-1','أرشيف الإنترنت · رفعه مستخدم · «without music» حسب وصف الرافع','غير رسمي'],
 ['أناشيد (بدون موسيقى)','أناشيد الأطفال','Nasheed for Children Without Music (2) (٢٢ ملفًا)','ia','nasheed-without-music-2','أرشيف الإنترنت · رفعه مستخدم · «without music» حسب وصف الرافع','غير رسمي'],
 ['أناشيد (بدون موسيقى)','أناشيد الأطفال','أناشيد بدون موسيقى للأطفال (٤ ملفًا)','ia','AnashidAtfal-QN','أرشيف الإنترنت · رفعه مستخدم · «بدون موسيقى» حسب وصف الرافع','غير رسمي']];
mk('ibt',`<div class="vh"><h2>الابتهالات والأناشيد</h2></div><div id="ibl"></div><div class="foot">لا نستضيف أي ملف صوتي. التشغيل مباشر من archive.org من مصدره الأصلي، والحقوق لأصحابها. جميع المقاطع صوت فقط. «غير رسمي» يعني رفع مستخدم ولم نتحقق من حقوقه.</div>`);
function ibt(){showView('ibt','more');let g='',h='';IB.forEach((x,i)=>{const t=x[0]+' · '+x[1];if(t!=g){g=t;h+=`<h3 style="margin:16px 4px 6px;color:var(--dn)">${x[0]} · ${x[1]}</h3>`}
 const link=x[3]=='yt'?'https://www.youtube.com/watch?v='+x[4]:'https://archive.org/details/'+x[4];
 h+=`<div class="card" style="padding:12px;margin-bottom:10px"><div style="font-weight:800;color:var(--dn)">${x[2]}</div><div style="font-size:12px;color:var(--mut);margin:4px 0 8px">${x[5]} <span class="gr" style="display:inline-flex"><span>${x[6]}</span></span></div><div class="ibp" data-ib="${i}"><button class="sm2 gold" data-ibp="${i}">▶ تشغيل</button> <a class="sm2" href="${link}" target="_blank" rel="noopener" style="text-decoration:none">المصدر ↗</a></div></div>`});$('ibl').innerHTML=h}
const iaA=new Audio();iaA.preload='none';let iaCur=null;
const fmt=s=>isFinite(s)?Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'):'0:00';
function iaUI(box,id,tr){const U=`https://archive.org/download/${id}/`;let k=-1,lim=30,fq='';
 const nm=t=>t.replace(/\.mp3$/i,'').replace(/_/g,' ').trim();
 box.innerHTML=`<div class="iap"><div class="iat">اختر مقطعًا للتشغيل</div><input type="range" class="iar" min="0" max="1000" value="0"><div class="iat2"><span class="ia1">0:00</span><span class="ia2">0:00</span></div><div class="iac"><button class="sm2" data-ia="prev">⏮</button><button class="sm2 gold" data-ia="pp">▶</button><button class="sm2" data-ia="next">⏭</button></div>${tr.length>8?'<input class="iaq" placeholder="ابحث في '+AR(tr.length)+' مقطعًا">':''}<div class="ial"></div><button class="iam" data-ia="more" style="display:none"></button></div>`;
 const q=s=>box.querySelector(s),pp=q('[data-ia=pp]');
 const list=()=>{const f=normA(fq),idx=tr.map((t,i)=>i).filter(i=>!f||normA(nm(tr[i])).includes(f));const sh=idx.slice(0,lim);
  q('.ial').innerHTML=sh.map(i=>`<button data-iat="${i}" class="${i==k?'on':''}"><span class="n">${AR(i+1)}</span><span>${nm(tr[i])}</span></button>`).join('')||'<p style="padding:10px;color:var(--mut)">لا نتائج</p>';
  const m=q('.iam');m.style.display=idx.length>lim?'block':'none';m.textContent='عرض المزيد ('+AR(idx.length-lim)+' متبقية)'};
 const play=i=>{k=(i+tr.length)%tr.length;iaCur=box;iaA.src=U+encodeURIComponent(tr[k]);iaA.play().catch(()=>{q('.iat').textContent='تعذر تشغيل هذا الملف'});q('.iat').textContent=nm(tr[k]);if(k>=lim)lim=k+1;list();const on=q('.ial .on');on&&on.scrollIntoView&&on.scrollIntoView({block:'nearest'})};
 box._next=()=>play(k+1);
 box.onclick=e=>{const b=e.target.closest('[data-ia],[data-iat]');if(!b)return;if(b.dataset.iat!=null)return play(+b.dataset.iat);const c=b.dataset.ia;if(c=='prev')play(k<0?0:k-1);else if(c=='next')play(k+1);else if(c=='more'){lim+=40;list()}else{if(iaCur!==box||!iaA.src)play(Math.max(k,0));else iaA.paused?iaA.play():iaA.pause()}};
 const sq=q('.iaq');if(sq)sq.oninput=e=>{fq=e.target.value.trim();lim=30;list()};
 q('.iar').oninput=e=>{if(iaCur===box&&iaA.duration)iaA.currentTime=iaA.duration*e.target.value/1000};
 box._sync=()=>{pp.textContent=(iaCur===box&&!iaA.paused)?'⏸':'▶';q('.iar').value=iaCur===box&&iaA.duration?iaA.currentTime/iaA.duration*1000:0;q('.ia1').textContent=iaCur===box?fmt(iaA.currentTime):'0:00';q('.ia2').textContent=iaCur===box?fmt(iaA.duration):'0:00'};
 list()}
['timeupdate','play','pause','loadedmetadata'].forEach(ev=>iaA.addEventListener(ev,()=>iaCur&&iaCur._sync&&iaCur._sync()));
iaA.addEventListener('ended',()=>iaCur&&iaCur._next&&iaCur._next());
document.addEventListener('click',e=>{const b=e.target.closest('[data-ibp]');if(!b)return;const x=IB[+b.dataset.ibp],p=b.parentNode;
 if(x[3]=='yt'){p.insertAdjacentHTML('beforebegin',`<iframe src="https://www.youtube-nocookie.com/embed/${x[4]}?autoplay=1&rel=0" allow="autoplay; encrypted-media; fullscreen" allowfullscreen style="width:100%;height:210px;border:0;border-radius:14px;margin-bottom:8px"></iframe>`);b.remove();return}
 b.textContent='جارٍ التحميل...';const box=document.createElement('div');p.parentNode.insertBefore(box,p);
 fetch('https://archive.org/metadata/'+x[4]).then(r=>r.json()).then(d=>{const tr=(d.files||[]).filter(f=>/\.mp3$/i.test(f.name)&&f.source!='derivative'||/\.mp3$/i.test(f.name)).map(f=>f.name);const u=[...new Set(tr)];if(!u.length)throw 0;iaUI(box,x[4],u);b.remove()}).catch(()=>{b.textContent='تعذر التحميل، افتح المصدر';box.remove()})});
window.ibt=ibt;if(location.hash=='#ibt')ibt();
})();
