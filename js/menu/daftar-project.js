/* MENU: Daftar Project
   Dipecah dari app.js lama. Semua file js/ berbagi satu lingkup global, urutan muatnya ada di index.html. */
let pjOpen=false;
const pjMax=()=>S.projects.reduce((a,p)=>{const m=/^PRJ-(\d+)$/.exec(p.kode||'');return m?Math.max(a,+m[1]):a},0);
function nextKode(){return 'PRJ-'+String(Math.max(pjMax(),S.projects.length)+1).padStart(3,'0')}
/* Kode ID selalu berurutan sesuai urutan di Daftar Project: bila ada yang dihapus, nomor di bawahnya otomatis naik mengisi kekosongan */
function pjRenum(){let ch=false;S.projects.forEach((p,i)=>{const k='PRJ-'+String(i+1).padStart(3,'0');if(p.kode!==k){p.kode=k;ch=true}});return ch}
function renameCust(o,n){S.rapf.forEach(r=>{if(r.project===o)r.project=n});S.rap.forEach(r=>{if(r.project===o)r.project=n});S.rapa.forEach(r=>{if(r.project===o)r.project=n});S.tlc.forEach(r=>{if(r.project===o)r.project=n});['input','output','adj'].forEach(k=>S[k].forEach(r=>{if(r.customer===o)r.customer=n}));[S.keg,S.lem].forEach(L=>L.forEach(r=>{if(r.proyek===o)r.proyek=n}))}
M.projects={t:"Daftar Project",f:[{k:"kode",l:"KODE ID (OTOMATIS)",t:"text",d:()=>nextKode(),ro:1},{k:"nama",l:"NAMA CUSTOMER",t:"text"},{k:"hp",l:"NO. HP / WHATSAPP",t:"tel",h:1},{k:"email",l:"EMAIL",t:"email",h:1},{k:"alamat",l:"ALAMAT PROJECT",t:"text"},{k:"jenis",l:"JENIS PROJECT",t:"text"},{k:"pic",l:"PIC (WAJIB)",t:"search",src:()=>picNames()},{k:"budget",l:"TOTAL PROJECT (RP)",t:"number",m:1},{k:"tglm",l:"TANGGAL MASUK",t:"date",d:()=>today(),h:1},{k:"catatan",l:"CATATAN",t:"text",h:1}]};
/* Validasi form project: PIC wajib dan harus dari Data PIC. Dipakai juga oleh penawaran.js */
function pjCheck(){const pic=String(form.pic||"").trim(),L=picNames();form.pic=pic;if(!L.length)return"Data PIC masih kosong. Isi dulu di Master → Data → DATA PIC, lalu pilih PIC untuk project ini.";if(!pic)return"PIC wajib diisi. Ketik lalu pilih nama dari daftar Data PIC.";if(!L.includes(pic))return"PIC \""+pic+"\" tidak ada di Data PIC. Pilih dari daftar, atau tambahkan dulu di Master → Data → DATA PIC.";const hp=String(form.hp||"").trim(),em=String(form.email||"").trim();if(hp){const n=hp.replace(/\D/g,"").length;if(n<9||n>15||/[^\d+\-\s()]/.test(hp))return"No. HP tidak valid"}if(em&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em))return"Format email tidak valid";return""}
S.projects.forEach((p,i)=>{if(!p.kode)p.kode="PRJ-"+String(i+1).padStart(3,"0");if(p.alamat==null)p.alamat=""});
save();

/* Tampilan Daftar Project: tombol "+ TAMBAH CUSTOMER" membuka formulir popup (logika simpan/edit tetap memakai mesin umum) */
function pjPage(){if(pjRenum()&&!document.body.classList.contains("ro"))save();const m=M.projects,op=pjOpen||ei>=0,vis=m.f.filter(f=>!f.h);
return title("projects")+`<style>.pjov{position:fixed;inset:0;background:rgba(15,23,42,.55);z-index:60;display:flex;align-items:flex-start;justify-content:center;padding:24px 16px;overflow:auto}.pjbox{background:#fff;border-radius:14px;width:100%;max-width:1000px;padding:20px 26px 22px;box-shadow:0 20px 60px rgba(0,0,0,.4);margin:auto}.pjbox .box{box-shadow:none;border:0;padding:0;margin:0;background:transparent}</style>
<div style="margin-bottom:14px"><button data-pj="new" style="background:#dce6f7;color:var(--ac);border:1px solid #c3d3ee;font-weight:700">＋ TAMBAH CUSTOMER</button></div>
${op?`<div class="pjov" data-pj="bg"><div class="pjbox"><div style="display:flex;align-items:center;justify-content:space-between;gap:10px;border-bottom:1px solid var(--bd);padding-bottom:10px;margin-bottom:12px"><div style="font-weight:800;font-size:18px">${ei>=0?"EDIT":"TAMBAH"} CUSTOMER</div><button class="g" data-pj="x" title="Tutup" style="padding:4px 12px;font-size:18px;line-height:1">✕</button></div><div class="box"><div class="form" id="fm">${m.f.map(fld).join("")}<div><button id="sv">${ei<0?"Simpan":"Update"}</button> <button class="g" id="cn">Batal</button></div></div></div></div></div>`:""}
<div class="box tw"><table><tr>${vis.map(f=>`<th${f.k==="pic"?` style="text-align:center"`:""}>${f.l.replace(" (OTOMATIS)","").replace(" (WAJIB)","")}</th>`).join("")}<th></th></tr>${S.projects.length?S.projects.map((r,i)=>`<tr>${vis.map(f=>`<td${f.k==="pic"?` style="text-align:center"`:""}>${f.m?fmt(r[f.k]):f.k==="nama"?`<span data-pj="v" data-i="${i}" style="cursor:pointer;font-weight:700;color:var(--ac)" title="Klik untuk melihat data customer">${esc(r.nama??"")}</span>`:esc(r[f.k]??"")}</td>`).join("")}<td><button class="ic" data-e="${i}" title="Edit" style="display:none">${ico("edit")}</button><button class="ic d" data-d="${i}" title="Hapus">${ico("del")}</button></td></tr>`).join(""):`<tr><td colspan="9" class="em">Belum ada data</td></tr>`}</table></div>`}
let pjSnap="";
mn.addEventListener("click",e=>{if(cur!=="projects")return;const t=e.target;if(!t||!t.closest)return;
const b=t.closest("[data-pj]");
if(b){const a=b.dataset.pj;if(a==="new"){pjOpen=true;resetForm("projects");render();return}
if(a==="v"){const i=+b.dataset.i,eb=document.body.classList.contains("ro")?null:document.querySelector(`[data-e="${i}"]`);if(eb)eb.click();else pjLihat(i);return}
if(a==="x"){const c=document.getElementById("cn");if(c)c.click();return}
if(a==="bg"&&t===b){const c=document.getElementById("cn");if(c)c.click();return}}
if(t.closest("[data-d]")){const n0=S.projects.length;setTimeout(()=>{if(cur==="projects"&&S.projects.length<n0){pjRenum();if(typeof tlSync==="function")tlSync();save();render()}},30);return}
if(t.closest("#cn")){pjOpen=false;return}
if(t.closest("#sv")){pjSnap=JSON.stringify(S.projects);setTimeout(()=>{if(cur==="projects"&&pjSnap!==JSON.stringify(S.projects)){pjRenum();pjOpen=false;if(typeof tlSync==="function")tlSync();save();render()}},30)}},true);

function pjLihat(i){const r=S.projects[i];if(!r)return;
const val=f=>f.m?fmt(r[f.k]):f.t==="date"?(r[f.k]?dmy(r[f.k]):""):r[f.k]||"",
rows=M.projects.f.map(f=>`<tr><td style="padding:7px 10px;color:#64748b;width:38%;border-bottom:1px solid #eef0f4">${f.l.replace(" (OTOMATIS)","").replace(" (WAJIB)","")}</td><td style="padding:7px 10px;border-bottom:1px solid #eef0f4;font-weight:600">${esc(val(f))||"-"}</td></tr>`).join("")+`<tr><td style="padding:7px 10px;color:#64748b;border-bottom:1px solid #eef0f4">PENAWARAN (PDF)</td><td style="padding:7px 10px;border-bottom:1px solid #eef0f4;font-weight:600">${r.pdf&&r.pdf.nama?esc(r.pdf.nama):"-"}</td></tr><tr><td style="padding:7px 10px;color:#64748b;border-bottom:1px solid #eef0f4">GAMBAR KERJA</td><td style="padding:7px 10px;border-bottom:1px solid #eef0f4;font-weight:600">${r.gk&&r.gk.nama?esc(r.gk.nama):"-"}</td></tr>`;
const o=dmOverlay(`<div style="font-weight:800;font-size:18px;margin-bottom:8px">DATA CUSTOMER <span style="font-weight:500;color:#64748b;font-size:13px">${esc(r.kode||"")}</span></div><table style="width:100%;border-collapse:collapse;font-size:14px">${rows}</table>${document.body.classList.contains("ro")?"":`<div style="margin-top:12px"><button data-pjedit="1" class="g">Edit data ini</button></div>`}`);
const eb=o.querySelector("[data-pjedit]");if(eb)eb.addEventListener("click",()=>{o.remove();const b=document.querySelector(`[data-e="${i}"]`);if(b)b.click()})}
