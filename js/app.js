/* INTI APLIKASI: ikon, daftar menu, data (S), simpan, fungsi bantu, tampilan umum (nav/render/go), CRUD umum
   Dipecah dari app.js lama. Semua file js/ berbagi satu lingkup global, urutan muatnya ada di index.html. */
const P={dashboard:"M3 3h7v9H3z M14 3h7v5h-7z M14 12h7v9h-7z M3 16h7v5H3z",
in:"M12 3v12 M7 10l5 5 5-5 M4 21h16",out:"M12 15V3 M7 8l5-5 5 5 M4 21h16",stok:"M21 8l-9-5-9 5v8l9 5 9-5z M3 8l9 5 9-5 M12 13v8",
project:"M3 7h6l2 2h10v10H3z",absensi:"M4 5h16v15H4z M4 10h16 M9 15l2 2 4-4",timeline:"M3 6h12 M3 12h18 M3 18h9",
daftar:"M8 6h13 M8 12h13 M8 18h13 M3 6h.01 M3 12h.01 M3 18h.01",rap:"M6 3h9l4 4v14H6z M9 12h7 M9 16h7",
belanja:"M3 4h2l2 11h11l2-8H6 M9 20h.01 M17 20h.01",master:"M4 6c0-2 16-2 16 0s-16 2-16 0v12c0 2 16 2 16 0V6 M4 12c0 2 16 2 16 0",
jasa:"M14 6a4 4 0 0 0 5 5l-9 9-3-3 9-9z",oper:"M12 8a4 4 0 100 8 4 4 0 000-8z M12 2v3 M12 19v3 M2 12h3 M19 12h3",
dok:"M6 3h9l4 4v14H6z",sop:"M9 3h6v3H9z M6 5h12v16H6z",qc:"M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z M9 12l2 2 4-4",
req:"M3 13l3-8h12l3 8v6H3z M3 13h5l1 2h6l1-2h5",sj:"M2 6h12v10H2z M14 10h4l3 3v3h-7 M6 19h.01 M17 19h.01",
inv:"M3 17l6-6 4 4 8-8 M15 7h6v6",printer:"M6 9V3h12v6 M6 18H4a1 1 0 01-1-1v-6a2 2 0 012-2h14a2 2 0 012 2v6a1 1 0 01-1 1h-2 M6 14h12v7H6z",edit:"M4 20h4L19 9l-4-4L4 16z",del:"M4 7h16 M9 7V4h6v3 M6 7l1 13h10l1-13",user:"M12 12a4 4 0 100-8 4 4 0 000 8z M4 21c0-4 4-6 8-6s8 2 8 6",
cash:"M3 6h18v12H3z M12 9a3 3 0 100 6 3 3 0 000-6z",trend:"M3 17l6-6 4 4 8-8 M15 7h6v6",tool:"M14 6a4 4 0 0 0 5 5l-9 9-3-3 9-9z"};
const IK={edit:'<path d="M11 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-6" style="fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round"/><path d="M18.5 3.2l2.3 2.3L12.3 14l-3.2.9.9-3.2z" style="fill:currentColor;stroke:currentColor;stroke-width:1;stroke-linejoin:round"/>',del:'<path fill-rule="evenodd" d="M8.5 3h7l1 1.5H20V7H4V4.5h3.5z M5.5 8.5h13l-1 11.3a1.2 1.2 0 0 1-1.2 1.2H7.7a1.2 1.2 0 0 1-1.2-1.2z M9.2 11v7.5h1.3V11z M13.5 11v7.5h1.3V11z" style="fill:currentColor;stroke:none"/>'};
const ico=(k)=>IK[k]?`<svg class="i" viewBox="0 0 24 24">${IK[k]}</svg>`:`<svg class="i" viewBox="0 0 24 24"><path d="${P[k]}"/></svg>`;
const COL={dashboard:"#2563eb",input:"#16a34a",output:"#ea580c",stok:"#7c3aed",absensi:"#0891b2",timeline:"#db2777",projects:"#3b82f6",rapawal:"#ca8a04",rap:"#dc2626",belanja:"#f97316",material:"#0d9488",jasa:"#8b5cf6",oper:"#64748b",sop:"#06b6d4",qc:"#22c55e",req:"#eab308",sj:"#2563eb",investasi:"#d97706",data:"#0ea5e9"};
const EMO={dashboard:"📊",in:"📥",out:"📤",stok:"📦",absensi:"👷",timeline:"📅",daftar:"🗂️",rap:"🧾",belanja:"🛒",master:"🪵",jasa:"🔧",oper:"⚙️",dok:"📄",sop:"📘",qc:"✅",req:"📝",sj:"🚚",inv:"📈",user:"👤",cash:"💵",trend:"📈",tool:"🛠️",project:"📁"};
const tile=(k,id,c)=>{c=c||COL[id]||"#2563eb";if(EMO[k])return`<span class="t em">${EMO[k]}</span>`;return`<span class="t" style="background:linear-gradient(135deg,${c},${c}bb)">${ico(k)}</span>`};
const MENU=[["DASHBOARD",[["dashboard","Dashboard","dashboard"]]],
["MANAJEMEN STOK",[["input","Input Barang","in"],["output","Output Barang","out"],["stok","Data Stok","stok"]]],
["DATA PROJECT",[["absensi","Absensi Harian","absensi"],["timeline","Timeline","timeline"],["projects","Daftar Project","daftar"],["rapawal","RAP Awal","rap"],["rap","RAP Final","rap"],["belanja","Belanja","belanja"]]],
["DATA MASTER",[["material","Material","master"],["jasa","Jasa","jasa"],["oper","Oprasional","oper"],["data","Data","user"]]],
["DOKUMEN",[["sop","SOP","sop"],["qc","Form QC","qc"],["pengambilan","Form Pengambilan Barang","req"],["sj","Surat Jalan","sj"]]],
["INVESTASI",[["investasi","Investasi","inv"]]]];
const SEED={projects:[{nama:"Budi Santoso",budget:50000000,tahap:"Produksi/Instalasi"},{nama:"Rina Kitchen",budget:80000000,tahap:"Pra-Produksi"},{nama:"Hotel Melati",budget:120000000,tahap:"Produksi/Instalasi"}],
rap:[{project:"Budi Santoso",real:30000000}],material:[{nama:"Multiplek 18mm",satuan:"Lembar",harga:310000,toko:"TB Jaya"},{nama:"HPL Taco",satuan:"Lembar",harga:285000,toko:"Toko Abadi"},{nama:"Engsel Sendok",satuan:"Pcs",harga:12000,toko:"TB Jaya"},{nama:"Lem Kayu",satuan:"Kg",harga:45000,toko:"Toko Abadi"}],input:[],output:[]};
let S;
try{S=JSON.parse(localStorage.getItem("crm1"))}catch(e){}
S=S||JSON.parse(JSON.stringify(SEED));
const save=()=>{try{localStorage.setItem("crm1",JSON.stringify(S))}catch(e){}if(window.JALUR&&window.JALUR.onSave)window.JALUR.onSave()};
const fmt=n=>"Rp "+(+n||0).toLocaleString("id-ID"),today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const projNames=()=>S.projects.map(p=>p.nama),matNames=()=>S.material.map(m=>m.nama);
const fillMat=c=>{const m=S.material.find(x=>x.nama===c.material);if(m){c.satuan=m.satuan;c.harga=m.harga;c.toko=m.toko}};
const stockFields=al=>[{k:"tgl",l:"Tanggal",t:"date"},{k:"alokasi",l:"Alokasi",t:"select",o:al,rr:1},
{k:"customer",l:"Customer",t:"search",src:projNames,show:c=>c.alokasi==="Project"},
{k:"material",l:"Barang Material",t:"search",src:matNames,on:fillMat,rr:1},{k:"qty",l:"Qty",t:"number"},
{k:"satuan",l:"Satuan",t:"text"},{k:"harga",l:"Harga",t:"number",m:1},{k:"toko",l:"Toko",t:"text",ts:c=>!c.jenis||c.jenis==="Material",src:supNames}];
const M={};
let cur="dashboard",form={},ei=-1;
const nav=()=>{sd.innerHTML='<div class="logo">'+'<img src="img/logo.jpg" alt="Logo" style="width:36px;height:36px;border-radius:10px;flex:none;display:block">'+'<div style="line-height:1.2"><div style="font-size:15px">JALUR</div><div style="font-size:10.5px;font-weight:400;letter-spacing:0;color:#8fa9e6;margin-top:2px">Produksi Manufactur</div></div></div>'+MENU.map(([g,it])=>`<div class="grp">${g}</div>`+it.map(([id,l,i])=>`<div class="nav ${id===cur?"on":""}" data-id="${id}">${tile(i,id)}${l.toUpperCase()}</div>`).join("")).join("")};
const title=id=>{for(const[g,it]of MENU)for(const x of it)if(x[0]===id)return`<h1>${tile(x[2],id)}${x[1].toUpperCase()}</h1>`;return""};
function resetForm(id){const c={};M[id].f.forEach(f=>{c[f.k]=f.d?f.d():f.t==="date"?today():f.t==="select"?(typeof f.o==="function"?f.o({})[0]:f.o[0]):f.t==="number"?"":""});form=c;ei=-1}
const supNames=()=>((S.dm&&S.dm.sup)||[]).map(r=>r.nama).filter(Boolean);
const supOk=(v,jenis)=>{v=(v||"").trim();if(!v)return"";const L=supNames();if(!L.length)return"Data Suplayer masih kosong. Isi dulu di Master → Data → Data Suplayer.";return L.includes(v)?"":"Toko \""+v+"\" tidak ada di Data Suplayer. Pilih dari daftar, atau tambahkan dulu di Master → Data → Data Suplayer."};
function fld(f){if(f.show&&!f.show(form))return"";const v=form[f.k]??"",LL=typeof f.l==="function"?f.l(form):f.l;
if(f.t==="select")return`<label>${LL}<select data-k="${f.k}">${(typeof f.o==="function"?f.o(form):f.o).map(o=>`<option ${o===v?"selected":""}>${o}</option>`).join("")}</select></label>`;
if(f.t==="search"||(f.ts&&f.ts(form)))return`<label>${LL}<input data-k="${f.k}" list="dl_${f.k}" value="${v}" autocomplete="off" placeholder="Ketik untuk cari..."><datalist id="dl_${f.k}">${f.src().map(x=>`<option value="${x}">`).join("")}</datalist></label>`;
return`<label>${LL}<input data-k="${f.k}" type="${f.t}" value="${v}"${f.ro?' readonly tabindex="-1" title="Terisi otomatis" style="opacity:.75;cursor:not-allowed"':""}></label>`}
function crud(id){const m=M[id];return title(id)+`<div class="box"><div class="form" id="fm">${m.f.map(fld).join("")}<div><button id="sv">${ei<0?"Simpan":"Update"}</button> ${ei>=0?'<button class="g" id="cn">Batal</button>':""}</div></div></div>
<div class="box tw"><table><tr>${m.f.filter(f=>!f.show||1).map(f=>`<th>${f.l}</th>`).join("")}<th></th></tr>${S[id].length?S[id].map((r,i)=>`<tr>${m.f.map(f=>`<td>${f.m?fmt(r[f.k]):(r[f.k]??"")}</td>`).join("")}<td>${m.pr?`<button class="ic" data-pr="${i}" title="Cetak">${ico("printer")}</button>`:""}<button class="ic" data-e="${i}" title="Edit">${ico("edit")}</button><button class="ic d" data-d="${i}" title="Hapus">${ico("del")}</button></td></tr>`).join(""):`<tr><td colspan="9" class="em">Belum ada data</td></tr>`}</table></div>`}
S.tim=S.tim||[];
S.abs=S.abs||{};
S.hpid=S.hpid||{};
S.keg=S.keg||[];
S.lem=S.lem||[];
S.adj=S.adj||[];
S.tlp=S.tlp||[];
S.tlc=S.tlc||[];
S.rapa=S.rapa||[];
S.rapf=S.rapf||[];
Object.keys(S.abs).forEach(k=>{if(k.includes('|')){const ym=k.slice(0,7),t=k.slice(8),o=S.abs[t]=S.abs[t]||{};Object.keys(S.abs[k]).forEach(d=>{o[ym+'-'+String(d).padStart(2,'0')]=S.abs[k][d]});delete S.abs[k]}});
const D=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)},add=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n),iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),satOf=d=>add(d,-((d.getDay()+1)%7)),HR=['MIN','SEN','SEL','RAB','KAM','JUM','SAB'];
let am=today().slice(0,7),brush=1,jt='harian',ed=null,et=-1,nsc=true,sw=-1,span=420,qs={},af=null,tb=0,addG=null,tls='',tspan=200,rf=null,rei=-1,addR=false;
const BL=['JAN','FEB','MAR','APR','MEI','JUN','JUL','AGU','SEP','OKT','NOV','DES'],ST={1:'Masuk',2:'Tidak masuk',3:'Cuti'},SY={1:'✓',2:'✗',3:'C'};
const wk=n=>[[1,6],[7,13],[14,20],[21,27],[28,n]],dmy=d=>(d||'').split('-').reverse().join('/'),esc=s=>String(s==null?'':s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
function render(){nav();let h;if(cur==="dashboard")h=dash();else if(cur==="stok")h=stok();else if(cur==="absensi")h=absensi();else if(cur==="input"||cur==="output")h=stk(cur);else if(cur==="qc")h=qc();else if(cur==="timeline")h=timeline();else if(cur==="rapawal")h=rapawal();else if(cur==="rap")h=rapfinal();else if(cur==="belanja")h=belanja();else if(cur==="sj")h=sjPage();else if(cur==="pengambilan")h=pgPage();else if(cur==="sop")h=spPage();else if(cur==="data")h=dataPage();else if(cur==="projects")h=pjPage();else if(MD[cur])h=matPage();else if(M[cur])h=crud(cur);
else h=title(cur)+`<div class="box em">Menu ini akan dibahas di tahap berikutnya.</div>`;mn.innerHTML=h;{const r=document.getElementById('sr');if(r&&nsc){r.scrollLeft=+r.dataset.off;nsc=false}}}
function go(id){cur=id;pjOpen=false;abOpen=false;matOpen=false;qf=null;qei=null;nsc=true;sw=-1;qs={};af=null;rf=null;rei=-1;ff=null;bf=null;addR=false;if(M[id])resetForm(id);render();sd.classList.remove("o")}
sd.onclick=e=>{const n=e.target.closest(".nav");if(n)go(n.dataset.id)};
mb.onclick=()=>sd.classList.toggle("o");
mn.addEventListener("input",e=>{const k=e.target.dataset.k;if(k)form[k]=e.target.type==="number"?e.target.value:e.target.value});
mn.addEventListener("change",e=>{const k=e.target.dataset.k;if(!k)return;const f=M[cur].f.find(x=>x.k===k);form[k]=e.target.value;if(f.on)f.on(form);if(f.rr)render()});
mn.onclick=e=>{const b=e.target.closest("button");if(!b)return;const m=M[cur];
if(b.dataset.pr!==undefined){printDoc(cur,+b.dataset.pr);return}
if(b.id==="sv"){if((cur==="input"||(cur==="output"&&(!form.jenis||form.jenis==="Material")))){const em=supOk(form.toko);if(em){alert(em);return}}if(!form[m.f[0].k]&&!form.material){alert("Lengkapi data dulu");return}
if(cur==="output"){if(!form.jenis)form.jenis="Material";if(!["Material","Jasa","Operasional"].includes(form.jenis)){alert("Jenis Output harus Material, Jasa, atau Operasional");return}}if((cur==="input"||cur==="output")&&(!form.material||!form.qty)){alert("Barang material dan Qty wajib diisi");return}if(form.alokasi==="Project"&&!form.customer){alert("Pilih customer untuk alokasi Project");return}if(cur==="output"&&form.jenis==="Material"&&!M.output.f.find(x=>x.k==="material").src().includes(form.material)){alert("Barang material harus dari Input Barang sesuai alokasi/customer");return}if(cur==="output"&&form.jenis!=="Material"){if(form.alokasi!=="Project"){alert("Jasa dan Operasional hanya untuk alokasi Project");return}if(!M.output.f.find(x=>x.k==="material").src().includes(form.material)){alert("Nama jasa/kegiatan harus dari RAP Awal customer ini");return}}
if(cur==="projects"){form.kode=(form.kode||"").trim();form.nama=(form.nama||"").trim();if(!form.kode||!form.nama||form.budget===""){alert("Kode ID, Nama Customer, dan Total Project wajib diisi");return}{const em=pjCheck();if(em){alert(em);return}}if(S.projects.some((p,i)=>i!==ei&&p.kode===form.kode)){alert("Kode ID sudah dipakai");return}if(S.projects.some((p,i)=>i!==ei&&p.nama===form.nama)){alert("Nama customer sudah ada");return}if(ei>=0&&S.projects[ei].nama!==form.nama)renameCust(S.projects[ei].nama,form.nama)}
const r={...form};if(r.alokasi&&r.alokasi!=="Project")r.customer="";if(ei>=0)S[cur][ei]=r;else S[cur].push(r);save();resetForm(cur);render()}
else if(b.id==="cn"){resetForm(cur);render()}
else if(b.dataset.e!==undefined){ei=+b.dataset.e;form={...S[cur][ei]};render();scrollTo(0,0)}
else if(b.dataset.d!==undefined){if(confirm("Hapus data ini?")){S[cur].splice(+b.dataset.d,1);save();resetForm(cur);render()}}};
const FSV=`<svg class='i' viewBox='0 0 24 24' style='fill:#fcd34d;stroke:#d97706'><path d='${P.project}'/></svg>`,dStr=()=>new Date().toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'}),rTot=f=>f.items.reduce((a,r)=>r.jenis==='tambah'?a:a+(+r.qty||0)*(+r.harga||0),0);
const JN={material:['MATERIAL','Nama barang','Toko'],jasa:['JASA','Nama jasa','Keterangan'],oper:['OPERASIONAL','Nama kegiatan','Keterangan'],tambah:['INPUT TAMBAHAN','Nama barang','Toko']},isMt=j=>j==='material'||j==='tambah',jn=r=>r.jenis||'material',rJ=(f,j)=>f.items.reduce((a,r)=>jn(r)===j?a+(+r.qty||0)*(+r.harga||0):a,0),getF=n=>S.rapa.find(x=>x.project===n)||(S.rapa.push({project:n,items:[]}),S.rapa[S.rapa.length-1]);
const PX='-webkit-print-color-adjust:exact;print-color-adjust:exact;',psortT=(a,b)=>(a.tgl||'')<(b.tgl||'')?-1:1,
pth=(t,a)=>`<th style='${PX}background:#dbe7fb;color:#12306e;font-size:10.5px;font-weight:700;padding:9px 7px;text-align:${a||'left'};white-space:nowrap'>${t}</th>`,
ptd=(t,a,b)=>`<td style='padding:9px 7px;border-bottom:1px solid #d5dcea;text-align:${a||'left'};font-size:11.5px;${b?'font-weight:700':''}'>${t}</td>`,
pbox=h=>`<div style='border:1px solid #d5dcea;border-radius:10px;overflow:hidden'>${h}</div>`,psec=t=>`<div style='font-weight:700;font-size:14px;margin:18px 0 8px'>${t}</div>`,
pempty=c=>`<tr><td colspan='${c}' style='padding:12px;text-align:center;font-size:11.5px'>Belum ada data</td></tr>`,
psum=R=>`<div style='${PX}border:1px solid #d5dcea;border-radius:14px;padding:16px;max-width:320px;margin-top:20px;font-size:13px;display:grid;gap:4px'>${R.map(([l,v,b,c])=>`<div style='display:flex;justify-content:space-between;gap:10px'><span style='color:#63708c'>${l}</span><span style='${b?'font-weight:700;':''}${c?'color:'+c:''}'>${v}</span></div>`).join('')}</div>`,
pTable=(t,nm,last,A,gl)=>psec(`${t} (${A.length})`)+pbox(`<table style='border-collapse:collapse;width:100%'><tr>${pth('TGL INPUT')}${pth(nm)}${pth('QTY','center')}${pth('SATUAN')}${pth('HARGA SATUAN','right')}${pth('JUMLAH','right')}${pth(last)}</tr>${A.length?A.map(r=>`<tr>${ptd(dmy(r.tgl))}${ptd(esc(r.material))}${ptd(esc(r.qty),'center')}${ptd(esc(r.satuan))}${ptd(fmt(r.harga),'right')}${ptd(fmt((+r.qty||0)*(+r.harga||0)),'right')}${ptd(esc(gl(r)))}</tr>`).join(''):pempty(7)}<tr><td colspan='5' style='padding:9px 7px;text-align:right;font-weight:700;font-size:11.5px'>JUMLAH ${t}</td><td style='padding:9px 7px;text-align:right;font-weight:700;font-size:11.5px'>${fmt(sumQ(A))}</td><td></td></tr></table>`),
pHead=(t,p)=>`<div style='font-weight:700;font-size:22px'>${t}</div><div style='font-size:12px;color:#475569;margin-top:4px'>${esc(p.kode||'')}${p.alamat?' \u00b7 '+esc(p.alamat):''} \u00b7 ${dStr()}</div>`;
P.print='M6 9V2h12v7 M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2 M6 14h12v8H6z';
S.jasa=S.jasa||[];
S.oper=S.oper||[];
S.investasi=S.investasi||[];
S.sop=S.sop||[];
S.sj=S.sj||[];
function printDoc(id,i){const m=M[id],r=S[id][i];if(!r)return;
const sg=t=>`<div style="width:30%;text-align:center;font-size:12px">${t}<div style="height:60px;border-bottom:1px solid #0f1e3d"></div><div style="margin-top:5px">(...............)</div></div>`;
const sgs={req:["Pemohon","Diketahui","Disetujui"],sj:["Pengirim","Sopir","Penerima"],sop:["Dibuat oleh","Diperiksa oleh","Disetujui oleh"]}[id];
const rows=m.f.map(f=>`<tr><td style="padding:7px 10px;border:1px solid #cfd8ea;background:#eaf0fc;font-weight:700;width:32%">${esc(f.l)}</td><td style="padding:7px 10px;border:1px solid #cfd8ea">${esc(f.m?fmt(r[f.k]):f.t==="date"?dmy(r[f.k]):r[f.k])}</td></tr>`).join("");
document.getElementById("pr").innerHTML=`<div style="font-family:Arial,Helvetica,sans-serif;color:#0f1e3d;line-height:1.4"><div style="font-weight:700;font-size:20px;margin-bottom:12px">${esc(m.t.toUpperCase())}</div><table style="border-collapse:collapse;width:100%;font-size:13px">${rows}</table><div style="display:flex;justify-content:space-around;margin-top:40px">${sgs.map(sg).join("")}</div></div>`;
const ot=document.title;document.title=" ";window.print();document.title=ot}
