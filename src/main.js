import './style.css'
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// ---- DATA anggota: slug:unit:kepala
const U={SK:'Sekretaris',BD:'Bendahara',LB:'Litbang',SW:'Dept. Software',NW:'Dept. Network',MM:'Dept. Multimedia',WS:'Div. Workshop',RD:'Div. Redaksi',HM:'Div. Humas',HR:'Div. HRD',KR:'Div. KRT'};
const D=`xeny-octavia-anggrainy:SK|fanisa-rahmania-hardiani:SK|riztika-merista-indriani:SK|ajrina-eka-putri:BD|benayya-nohan-admiraldo:BD|hilwa-azka-amalia-kukuh:BD|riki-ulir-niam:SW:k|labib-fauzi-khoirul-anam:SW|muhammad-bahrul-qolbi-shufi:SW|shafira-hasna-fauzi:SW|dyo-langgeng-saputra:NW:k|ahmad-aidan-novetra:NW|muhammad-ramzi-ro-if:NW|mukhlish-pratama-mulya:NW|muhammad-rhafi-hairy-muslim:MM:k|ahmad-adi-nugroho:MM|ahmad-fajril-falah:MM|m-radhit-ulumudin:MM|abimanyu-gilar-waluyo:WS:k|dimas-aji-mirza-hakim:WS|kurnia-angga-dimas-pratama:WS|muhammad-ziddan-arrahman:WS|rafif-ali-fahrezi:WS|rahmatul-laila-nuur-arifah:WS|audy-rahmania-wahyu-aji:RD:k|maisarrah-khairunnisa-az-zahra:RD|nazriel-farras-khairiya-putra-sisworo:RD|salma-cahyaningtyas:RD|gianita-anargya-putri:HM:k|ivan-priya-janitra:HM|najwa-frizky-aulia:HM|vanesa-mutiara-a-n:HR:k|chelsa-bunga-m:HR|mikhael-surya-adeputra:HR|noverico-dafa-putra-setiawan:HR|sevia-sentra-hati:HR|pranaja-luthfi-belian:KR:k|mita-aulya-mustafa:KR|muhammad-dzaky-afani:KR|muhammad-faiq-audah:KR|nur-aini-immawati:KR|satrio-adzi-priambodo:KR|suci-aulia-putri:KR|ulfan-nayaka-dipta:KR|akbar-hakim-muzaky:LB|dwy-noor-fatimah:LB|feby-yuanggi-putri:LB|hafizh-iman-wicaksono:LB|ika-fuji-astuti:LB|muhammad-ihsan-naufal:LB|muhammad-ilham-rijal-thaariq:LB|wahyu-prasetyo-wibowo:LB`.split('|').map(s=>{const[a,u,k]=s.split(':');return{s:a,u,k:!!k,n:a.replace(/-/g,' ').replace(/\b\w/g,c=>c.toUpperCase())}});
const grid=$('#grid'),chips=$('#chips');let cur='all';
grid.innerHTML=D.map(m=>`<figure class="card relative rounded-2xl overflow-hidden" data-u="${m.u}" data-n="${m.n.toLowerCase()}"><img loading="lazy" src="/assets/m/${m.s}.webp" alt="${m.n}, ${m.k?'Kepala ':'Staff '}${U[m.u]}" class="w-full block">${m.k?'<span class="absolute top-2 left-2 grad text-[11px] font-semibold px-2.5 py-1 rounded-full">Kepala</span>':''}</figure>`).join('');
chips.innerHTML=[['all','Semua'],...Object.entries(U)].map(([k,v])=>`<button class="chip glass rounded-full px-4 py-2 text-sm ${k=='all'?'on':''}" data-k="${k}">${v}</button>`).join('');
function filt(){const q=$('#q').value.trim().toLowerCase();let c=0;$$('#grid .card').forEach(e=>{const ok=(cur=='all'||e.dataset.u==cur)&&e.dataset.n.includes(q);e.classList.toggle('hide',!ok);if(ok){c++;e.animate([{opacity:0,transform:'scale(.9)'},{opacity:1,transform:'none'}],{duration:350})}});$('#cnt').textContent=`Menampilkan ${c} dari ${D.length} anggota`;$('#empty').classList.toggle('hidden',c>0)}
chips.onclick=e=>{const b=e.target.closest('button');if(!b)return;cur=b.dataset.k;$$('.chip').forEach(x=>x.classList.toggle('on',x==b));filt()};
$('#q').oninput=filt;filt();
// ---- Galeri & Kegiatan
const A=[['sidum','Sidang Umum','Forum bersama pengurus dan anggota untuk menentukan arah organisasi.'],['raker','Rapat Kerja','Pengurus menyusun program kerja satu periode.'],['regen','Regenerasi','Serah terima kepengurusan ke generasi berikutnya.'],['farewell','Farewell','Malam perpisahan untuk pengurus periode sebelumnya.'],['class','PCC Class','Kelas belajar bersama untuk anggota.'],['gtp','GTP','Sesi belajar yang diikuti banyak peserta.'],['seminar','Seminar Nasional','Acara terbuka dengan pembicara tamu.'],['techcomfest','TechComFest 2026','Ajang teknologi tempat anggota PCC berprestasi.'],['sosial','Kegiatan Sosial','Berbagi bersama anak-anak di lingkungan sekitar.']];
$('#act').innerHTML=A.map(([f,t,d])=>`<article class="card glass rounded-3xl overflow-hidden group cursor-pointer" data-img="/assets/g/${f}.webp" data-t="${t}"><div class="overflow-hidden aspect-[4/3]"><img loading="lazy" src="/assets/g/${f}.webp" alt="${t}" class="w-full h-full object-cover transition duration-700 group-hover:scale-110"></div><div class="p-5"><h3 class="font-d font-semibold text-lg">${t}</h3><p class="text-sm text-blue-100/70 mt-1">${d}</p></div></article>`).join('');
const G=Array.from({length:23},(_,i)=>`g${String(i+1).padStart(2,'0')}`);
$('#gal').innerHTML=G.map((g,i)=>`<button class="gi block w-full overflow-hidden rounded-2xl break-inside-avoid relative group" data-i="${i}"><img loading="lazy" src="/assets/g/${g}.webp" alt="Dokumentasi kegiatan PCC ${i+1}" class="w-full block transition duration-700 group-hover:scale-110"><span class="absolute inset-0 bg-gradient-to-t from-pink-500/50 to-transparent opacity-0 group-hover:opacity-100 transition"></span></button>`).join('');
// ---- Lightbox
const lb=$('#lb'),li=$('#li');let gi=0;const src=i=>`/assets/g/${G[i]}.webp`;
const show=i=>{gi=(i+G.length)%G.length;li.src=src(gi);lb.classList.remove('hidden');lb.classList.add('grid')},hide=()=>{lb.classList.add('hidden');lb.classList.remove('grid')};
$('#gal').onclick=e=>{const b=e.target.closest('.gi');if(b)show(+b.dataset.i)};
$('#act').onclick=e=>{const c=e.target.closest('article');if(c){li.src=c.dataset.img;gi=-1;lb.classList.remove('hidden');lb.classList.add('grid')}};
$('#lx').onclick=hide;$('#lp').onclick=()=>show(gi-1);$('#ln').onclick=()=>show(gi+1);lb.onclick=e=>{if(e.target==lb)hide()};
addEventListener('keydown',e=>{if(lb.classList.contains('hidden'))return;if(e.key=='Escape')hide();if(e.key=='ArrowLeft')show(gi-1);if(e.key=='ArrowRight')show(gi+1)});
// ---- Nav, scroll, reveal, counters, typing
$('#mb').onclick=()=>$('#mm').classList.toggle('hidden');$$('#mm a').forEach(a=>a.onclick=()=>$('#mm').classList.add('hidden'));
const nav=$('#nav'),bar=$('#bar');
addEventListener('scroll',()=>{const y=scrollY;nav.classList.toggle('bg-navy/80',y>40);nav.classList.toggle('backdrop-blur-lg',y>40);bar.style.width=y/(document.body.scrollHeight-innerHeight)*100+'%'},{passive:true});
const ids=['beranda','tentang','struktur','galeri','kegiatan','kontak'];
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('.nl').forEach(a=>a.classList.toggle('grad',a.getAttribute('href')=='#'+e.target.id))}),{threshold:.35}).observe&&ids.forEach(i=>{});
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('.nl').forEach(a=>a.classList.toggle('grad',a.getAttribute('href')=='#'+e.target.id))}),{threshold:.35});ids.forEach(i=>so.observe($('#'+i)));
const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}}),{threshold:.15});$$('.rv,.rvx').forEach(e=>ro.observe(e));
const startHero=()=>{
$$('[data-n]').forEach(e=>{if(!e.matches('dd'))return;const t=+e.dataset.n;let n=0;const st=setInterval(()=>{n+=Math.ceil(t/40);if(n>=t){n=t;clearInterval(st)}e.textContent=n+(t>9?'+':'')},35)});
const W=['kelas belajar','workshop','seminar','lomba','kegiatan sosial'];let wi=0,ci=0,del=false;(function tp(){const w=W[wi];ci+=del?-1:1;$('#typ').textContent=w.slice(0,ci);let d=del?40:90;if(!del&&ci==w.length){del=true;d=1400}else if(del&&ci==0){del=false;wi=(wi+1)%W.length;d=300}setTimeout(tp,d)})();
};
// ---- Tilt
$$('.tilt').forEach(t=>{t.addEventListener('mousemove',e=>{const r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;t.style.transform=`perspective(700px) rotateY(${x*14}deg) rotateX(${-y*14}deg) scale(1.03)`});t.addEventListener('mouseleave',()=>t.style.transform='')});
// ---- Hero network canvas
const cv=$('#cv'),cx=cv.getContext('2d');let P=[],mx=-999,my=-999,W2,H2;
function rs(){W2=cv.width=cv.offsetWidth;H2=cv.height=cv.offsetHeight;P=Array.from({length:Math.min(90,W2/14|0)},()=>({x:Math.random()*W2,y:Math.random()*H2,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5}))}
rs();addEventListener('resize',rs);
$('#beranda').addEventListener('mousemove',e=>{const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;const g=$('#glow');g.style.left=mx+'px';g.style.top=my+'px'});
(function loop(){cx.clearRect(0,0,W2,H2);P.forEach((p,i)=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W2)p.vx*=-1;if(p.y<0||p.y>H2)p.vy*=-1;const dm=Math.hypot(p.x-mx,p.y-my);if(dm<140){p.x+=(p.x-mx)/dm*1.5;p.y+=(p.y-my)/dm*1.5}cx.fillStyle=i%3?'#8fb0ff':'#ff7ac0';cx.beginPath();cx.arc(p.x,p.y,2,0,7);cx.fill();for(let j=i+1;j<P.length;j++){const q=P[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<120){cx.strokeStyle=`rgba(${i%3?'143,176,255':'255,122,192'},${.35*(1-d/120)})`;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(q.x,q.y);cx.stroke()}}});requestAnimationFrame(loop)})();

// ---- 7 layers
const L=[['Religious','Nilai religius menjadi landasan sikap dan perilaku.'],['Passion','Semangat untuk terus belajar dan berkarya.'],['Transparent','Terbuka dalam informasi dan pengambilan keputusan.'],['Sinergy','Bekerja bersama agar hasilnya lebih besar.'],['Care','Peduli kepada sesama anggota dan lingkungan.'],['Respect','Saling menghargai setiap anggota dan perbedaannya.'],['Focus','Fokus pada tujuan dan tanggung jawab yang diemban.']];
const pyr=$('#pyr'),pyd=$('#pyd');
pyr.style.clipPath='polygon(17% 0,83% 0,100% 100%,0 100%)';
pyr.innerHTML=L.map(([n],i)=>{const t=i/6,l=80-45*t;return `<button class="py" role="listitem" data-i="${i}" style="--d:${(6-i)*.13}s;background:hsl(${335-107*t} ${100-15*t}% ${l}%);color:${l>58?'#080f3d':'#fff'}">${n.toUpperCase()}</button>`}).join('');
const pick=i=>{$$('.py').forEach((b,k)=>b.classList.toggle('sel',k==i));pyd.innerHTML=`<div><h4 class="font-d font-extrabold text-xl gtext">${L[i][0]}</h4><p class="mt-1 text-blue-100/80">${L[i][1]}</p></div>`;pyd.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:350})};
pyr.onclick=e=>{const b=e.target.closest('.py');if(b)pick(+b.dataset.i)};
pyr.onmouseover=e=>{const b=e.target.closest('.py');if(b&&matchMedia('(hover:hover)').matches)pick(+b.dataset.i)};
pyr.onfocusin=e=>{const b=e.target.closest('.py');if(b)pick(+b.dataset.i)};
// ---- Flip cards visi & misi
const fl=$$('[data-flip]'),ab=$('#auto');let auto=true,vis=false,tm=[];
const setO=(e,o)=>{e.classList.toggle('open',o);e.setAttribute('aria-pressed',o)};
const stop=()=>{tm.forEach(clearTimeout);tm=[]};
const cyc=()=>{stop();if(!auto||!vis)return;tm=[setTimeout(()=>setO(fl[0],true),700),setTimeout(()=>setO(fl[1],true),1700),setTimeout(()=>fl.forEach(e=>setO(e,false)),10000),setTimeout(cyc,12500)]};
const lab=()=>{$('#atx').textContent='Balik otomatis: '+(auto?'nyala':'mati');ab.setAttribute('aria-pressed',auto);$('#adot').classList.toggle('animate-pulse',auto);$('#adot').classList.toggle('bg-pink-400',auto);$('#adot').classList.toggle('bg-slate-400',!auto)};
fl.forEach(e=>{const f=()=>{auto=false;stop();lab();setO(e,!e.classList.contains('open'))};e.onclick=f;e.onkeydown=k=>{if(k.key=='Enter'||k.key==' '){k.preventDefault();f()}}});
ab.onclick=()=>{auto=!auto;lab();if(auto){fl.forEach(e=>setO(e,false));cyc()}else stop()};
new IntersectionObserver(es=>es.forEach(e=>{vis=e.isIntersecting;vis?cyc():stop()}),{threshold:.4}).observe($('#auto').parentElement.parentElement);
// ---- Splash
(()=>{const sp=$('#splash');let fin=false,raf;
const end=()=>{if(fin)return;fin=true;cancelAnimationFrame(raf);sp.classList.add('out');setTimeout(()=>{document.body.classList.add('ready');startHero()},700);setTimeout(()=>{sp.remove();document.body.style.overflow=''},1700)};
if(matchMedia('(prefers-reduced-motion:reduce)').matches){sp.remove();document.body.classList.add('ready');startHero();return}
document.body.style.overflow='hidden';
$('#stitle').innerHTML=[...'Polytechnic Computer Club'].map((c,i)=>`<span class="sl" style="--i:${i}">${c==' '?'&nbsp;':c}</span>`).join('');
const S=[[0,'Memuat aset…'],[35,'Menyiapkan tampilan…'],[70,'Menghubungkan anggota…'],[100,'Selamat datang di PCC!']],T=4200,t0=performance.now();
(function f(n){const p=Math.min(1,(n-t0)/T),e=1-Math.pow(1-p,2.2),v=Math.round(e*100);$('#sbar').style.width=v+'%';$('#spct').textContent=v+'%';$('#sst').textContent=S.filter(s=>v>=s[0]).pop()[1];if(p<1)raf=requestAnimationFrame(f);else setTimeout(end,600)})(t0);
$('#skip').onclick=end;setTimeout(end,9000)})();
