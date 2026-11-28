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
const mm=document.createElement('div');mm.className='sheet';mm.id='msheet';mm.innerHTML='<div class="sh1"><b>المزيد</b><button class="x" id="mx">✕</button></div><div class="menu" style="padding:6px 16px calc(18px + env(safe-area-inset-bottom))"><button data-m="listen"><span style="font-size:22px">🎧</span><span>الاستماع للقرآن<small>قراء متعددون</small></span></button><button data-m="hadith"><span style="font-size:22px">📜</span><span>الأحاديث النبوية<small>الكتب الستة والموطأ والأربعون</small></span></button><button data-m="bm"><span style="font-size:22px">🔖</span><span>العلامات<small>الآيات المحفوظة</small></span></button><button data-m="pray"><span style="font-size:22px">🕌</span><span>مواقيت الصلاة والقبلة<small>الهيئة المصرية العامة للمساحة</small></span></button></div>';document.body.appendChild(mm);
const closeM=()=>{mm.classList.remove('on');$('shade').classList.remove('on')};
$('mx').onclick=closeM;
mm.onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;closeM();const m=b.dataset.m;if(m=='listen')$('player').classList.add('on');else if(m=='bm')home('bm');else if(m=='pray')pray();else if(m=='hadith')hadith()};
dock.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset.d;
 if(d=='home')home();else if(d=='read'){hideX();const l=L('last',[1,1]);open_(l[0],l[1])}
 else if(d=='adhkar')showView('adhkar','adhkar');else if(d=='wird')wird();
 else if(d=='more'){mm.classList.add('on');$('shade').classList.add('on')}};
$('shade').addEventListener('click',closeM);
if(location.hash=='#adhkar')showView('adhkar','adhkar');

/* ---------- hadith ---------- */
const HSRC='مصدر النص: مجموعة hadith-api (github.com/fawazahmed0/hadith-api) عن موقع sunnah.com. الأبواب بترتيب الكتاب نفسه كما وردت في المصدر. عناوين الكتب بالعربية من AhmedBaset/hadith-json (عن sunnah.com). الدرجات منسوبة لأصحابها.';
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
})();
