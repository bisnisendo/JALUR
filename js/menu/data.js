/* MENU: Data (di bagian DATA MASTER): tiga bagan sejajar, yaitu Data Suplayer, Data PIC, Data Tukang.
   Setiap data baru WAJIB melengkapi formulirnya dulu. PIC dan Tukang wajib sampai foto KTP.
   Penyimpanan : S.dm = { sup:[], pic:[], tkg:[] } (ikut tersimpan otomatis ke Supabase seperti data lain).
   Foto KTP : Supabase Storage, bucket privat "ktp" (jalankan supabase/data-master.sql). Hanya ADMIN yang bisa melihat/mengunggah.
   Staff : hanya melihat daftar; NIK disamarkan dan foto KTP tidak bisa dibuka. */
S.dm=S.dm||{};["sup","pic","tkg"].forEach(k=>{S.dm[k]=S.dm[k]||[]});
const DM_ORANG=[{h:"Data Diri",f:[["id","ID","text",1],["nama","Nama lengkap (sesuai KTP)","text",1],["nik","NIK (16 digit)","text",1],["tmpt","Tempat lahir","text",1],["lahir","Tanggal lahir","date",1],["jk","Jenis kelamin","select",1,["","Laki-laki","Perempuan"]],["kawin","Status perkawinan","select",1,["","Belum kawin","Kawin","Cerai"]],["hp","No. HP / WhatsApp","tel",1],["email","Email","email",0]]},
{h:"Alamat",f:[["alamat","Alamat sesuai KTP","text",1],["kota","Kota / Kabupaten","text",1],["domisili","Alamat domisili (kosongkan bila sama dengan KTP)","text",0]]},
{h:"Kontak Darurat",f:[["dnama","Nama kontak darurat","text",1],["dhub","Hubungan","text",1],["dhp","No. HP kontak darurat","tel",1]]}];
const DMC={
sup:{n:"Suplayer",pre:"SUP",judul:"Data Suplayer",kol:["kategori","hp","kota"],ktp:0,sec:[{h:"Database Suplayer",f:[["id","ID Suplayer","text",1],["nama","Nama suplayer / perusahaan","text",1],["kategori","Jenis barang yang disuplai","text",1],["kontak","Nama kontak (sales)","text",1],["hp","No. HP / WhatsApp","tel",1],["email","Email","email",0],["alamat","Alamat lengkap","text",1],["kota","Kota","text",1],["npwp","NPWP","text",0],["bank","Bank","text",1],["norek","No. rekening","text",1],["anrek","Atas nama rekening","text",1],["termin","Termin pembayaran","select",0,["","Tunai","COD","7 hari","14 hari","30 hari","45 hari","60 hari"]],["catatan","Catatan","text",0]]}]},
pic:{n:"PIC",pre:"PIC",judul:"Data PIC",kol:["jabatan","hp","kota"],ktp:1,sec:[...DM_ORANG,{h:"Pekerjaan",f:[["jabatan","Jabatan / bagian","text",1],["masuk","Tanggal bergabung","date",1],["bank","Bank","text",0],["norek","No. rekening","text",0],["anrek","Atas nama rekening","text",0]]}]},
tkg:{n:"Tukang",pre:"TKG",judul:"Data Tukang",kol:["keahlian","hp","kota"],ktp:1,sec:[...DM_ORANG,{h:"Pekerjaan",f:[["keahlian","Keahlian / spesialis","text",1],["status","Status kerja","select",1,["","Tetap","Borongan","Harian"]],["tarif","Tarif harian (Rp)","number",0],["masuk","Tanggal bergabung","date",1],["bank","Bank","text",0],["norek","No. rekening","text",0],["anrek","Atas nama rekening","text",0]]}]}};
let dmOpen={sup:false,pic:false,tkg:false},dmTab="sup",dmQ="",dmBusy=false,dmEi={sup:-1,pic:-1,tkg:-1},dmF={sup:{},pic:{},tkg:{}},dmPend={};
const dmRo=()=>document.body.classList.contains("ro"),dmOn=()=>!!window.db&&!(window.JALUR_CONFIG&&window.JALUR_CONFIG.LOCAL_MODE),
dmFields=t=>DMC[t].sec.flatMap(s=>s.f),dmLabel=(t,k)=>{const x=dmFields(t).find(a=>a[0]===k);return x?x[1]:k},
dmNext=t=>{const mx=Math.max(0,...S.dm[t].map(r=>+String(r.id||"").replace(/\D/g,"")||0));return DMC[t].pre+"-"+String(mx+1).padStart(3,"0")},
dmNik=v=>dmRo()?String(v||"").replace(/^(\d{12})(\d{4})$/,"************$2"):(v||"");
function dmKompres(file){return new Promise((res,rej)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{URL.revokeObjectURL(u);const sc=Math.min(1,1400/Math.max(im.width,im.height)),w=Math.max(1,Math.round(im.width*sc)),h=Math.max(1,Math.round(im.height*sc)),c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,w,h);x.drawImage(im,0,0,w,h);c.toBlob(b=>b?res(b):rej(new Error("Foto tidak bisa diproses")),"image/jpeg",.85)};im.onerror=()=>{URL.revokeObjectURL(u);rej(new Error("File ini tidak bisa dibaca sebagai foto. Gunakan JPG atau PNG."))};im.src=u})}
const dmBlobUrl=b=>new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(b)});
function dataPage(){const t=dmTab,C=DMC[t],f=dmF[t];if(!f.id&&dmEi[t]<0)f.id=dmNext(t);
const tabs=["sup","pic","tkg"].map(k=>`<span class="dmt${k===t?" on":""}" data-dm="tab" data-t="${k}">${DMC[k].judul.toUpperCase()}<b>${S.dm[k].length}</b></span>`).join("");
const fl=([k,l,ty,rq,op])=>`<label>${l}${rq?' <b style="color:#dc2626">*</b>':""}${ty==="select"?`<select data-dmf="${k}">${op.map(o=>`<option value="${qa(o)}" ${f[k]===o?"selected":""}>${o||"- pilih -"}</option>`).join("")}</select>`:`<input data-dmf="${k}" type="${ty}" value="${qa(f[k]??"")}"${k==="nik"?' maxlength="16" inputmode="numeric" placeholder="16 digit"':""}${ty==="tel"?' inputmode="tel"':""}>`}</label>`;
const k0=f.ktp,ktpInfo=dmPend[t]?`Siap diunggah: ${esc(dmPend[t].nama)} (${Math.max(1,Math.round(dmPend[t].blob.size/1024))} KB)`:k0&&(k0.path||k0.data)?`Foto KTP sudah tersimpan${k0.nama?": "+esc(k0.nama):""}. Pilih file baru untuk menggantinya.`:"Belum ada foto KTP. Wajib diunggah.";
const q=dmQ.trim().toLowerCase(),rows=S.dm[t].map((r,i)=>[r,i]).filter(([r])=>!q||Object.values(r).some(v=>typeof v==="string"&&v.toLowerCase().includes(q)));
const KL={hp:"NO. HP",kota:"KOTA",jabatan:"JABATAN",keahlian:"KEAHLIAN",kategori:"JENIS BARANG"},ths=C.kol.map(k=>`<th>${KL[k]||esc(dmLabel(t,k)).toUpperCase()}</th>`).join("");
return title("data")+`<style>.dmt{display:inline-flex;align-items:center;gap:8px;padding:10px 18px;border-radius:10px;background:#fff;border:1px solid var(--bd);font-weight:700;cursor:pointer;color:var(--mu)}.dmt b{background:#e5ebf6;border-radius:999px;font-size:12px;padding:1px 8px;color:var(--ac)}.dmt.on{background:var(--ac);color:#fff;border-color:var(--ac)}.dmt.on b{background:rgba(255,255,255,.2);color:#fff}.dmh{font-weight:800;color:var(--ac);margin:14px 0 6px;grid-column:1/-1}</style>
<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px">${tabs}</div>
${(dmOpen[t]||dmEi[t]>=0)?"":`<div style="margin-bottom:14px"><button data-dm="new">＋ TAMBAH ${C.judul.toUpperCase()}</button></div>`}
${(dmOpen[t]||dmEi[t]>=0)?`<div class="box"><div style="font-weight:800;font-size:15px;margin-bottom:4px">${dmEi[t]>=0?"EDIT":"TAMBAH"} ${C.judul.toUpperCase()}</div><div style="font-size:12px;color:var(--mu);margin-bottom:6px">Kolom bertanda <b style="color:#dc2626">*</b> wajib diisi${C.ktp?", termasuk foto KTP":""}.</div>
${C.sec.map(s=>`<div class="dmh">${s.h}</div><div class="form">${s.f.map(fl).join("")}</div>`).join("")}
${C.ktp?`<div class="dmh">Foto KTP <b style="color:#dc2626">*</b></div><div class="form"><label>Pilih foto KTP<input type="file" accept="image/*" data-dmfile></label><div id="dmfi" style="grid-column:span 2;font-size:12.5px;color:var(--mu);align-self:center">${ktpInfo}</div></div>`:""}
<div style="margin-top:14px"><button data-dm="save">${dmEi[t]>=0?"Update":"Simpan"}</button>${(dmOpen[t]||dmEi[t]>=0)?' <button class="g" data-dm="cancel">Batal</button>':""}</div></div>`:""}
<div style="display:flex;gap:10px;margin:12px 0;flex-wrap:wrap"><input id="mq" placeholder="Cari ${C.n.toLowerCase()}..." value="${qa(dmQ)}" style="flex:1;min-width:240px"></div>
<div class="box tw"><table><tr><th>ID</th><th>NAMA</th>${ths}${C.ktp?"<th>KTP</th>":""}<th></th></tr>${rows.length?rows.map(([r,i])=>`<tr><td>${esc(r.id)}</td><td><span data-dm="v" data-i="${i}" style="cursor:pointer;font-weight:700;color:var(--ac)" title="Klik untuk melihat data lengkap">${esc(r.nama)}</span></td>${C.kol.map(k=>`<td>${esc(r[k]||"-")}</td>`).join("")}${C.ktp?`<td>${r.ktp&&(r.ktp.path||r.ktp.data)?(dmRo()?"🔒":`<span data-dm="k" data-i="${i}" style="cursor:pointer" title="Lihat foto KTP">🪪</span>`):"-"}</td>`:""}<td style="white-space:nowrap"><button class="ic" data-dm="e" data-i="${i}" title="Edit">${ico("edit")}</button><button class="ic d" data-dm="d" data-i="${i}" title="Hapus">${ico("del")}</button></td></tr>`).join(""):`<tr><td colspan="${4+C.kol.length-1+(C.ktp?1:0)}" class="em">${q?"Data tidak ditemukan":"Belum ada data"}</td></tr>`}</table></div>`}
function dmOverlay(inner){const old=document.getElementById("dmov");if(old)old.remove();const o=document.createElement("div");o.id="dmov";o.setAttribute("style","position:fixed;inset:0;background:rgba(15,23,42,.6);z-index:70;display:flex;align-items:center;justify-content:center;padding:16px");o.innerHTML=`<div style="background:#fff;color:#0f1e3d;border-radius:14px;width:100%;max-width:720px;max-height:92vh;overflow:auto;padding:22px 26px;box-shadow:0 20px 60px rgba(0,0,0,.4)">${inner}<div style="text-align:right;margin-top:14px"><button data-dmx="1">Tutup</button></div></div>`;o.addEventListener("click",e=>{if(e.target===o||e.target.closest("[data-dmx]"))o.remove()});document.body.appendChild(o);return o}
async function dmFoto(r){const o=dmOverlay(`<div style="font-weight:800;font-size:17px;margin-bottom:10px">Foto KTP: ${esc(r.nama)}</div><div id="dmimg" style="text-align:center;color:#64748b">Memuat foto...</div>`),box=o.querySelector("#dmimg");
try{let u=r.ktp.data;if(!u){if(!dmOn())throw new Error("Server belum disetel");const x=await window.db.storage.from("ktp").createSignedUrl(r.ktp.path,300);if(x.error||!x.data)throw new Error("Foto tidak ditemukan atau Anda bukan admin");u=x.data.signedUrl}box.innerHTML=`<img src="${u}" alt="KTP" style="max-width:100%;max-height:70vh;border-radius:10px;border:1px solid #d5dcea">`}catch(e){box.textContent="Foto tidak bisa dibuka: "+(e.message||"gagal")}}
function dmLihat(i){const t=dmTab,C=DMC[t],r=S.dm[t][i];if(!r)return;
const row=([k,l,ty])=>`<tr><td style="padding:6px 10px;color:#64748b;width:42%;border-bottom:1px solid #eef0f4">${l}</td><td style="padding:6px 10px;border-bottom:1px solid #eef0f4;font-weight:600">${esc(k==="nik"?dmNik(r[k]):ty==="date"?(r[k]?dmy(r[k]):""):r[k]||"")||"-"}</td></tr>`;
dmOverlay(`<div style="font-weight:800;font-size:18px;margin-bottom:6px">${esc(r.nama)} <span style="font-weight:500;color:#64748b;font-size:13px">${esc(r.id)}</span></div>${C.sec.map(s=>`<div style="font-weight:800;color:var(--ac);margin:12px 0 4px">${s.h}</div><table style="width:100%;border-collapse:collapse;font-size:14px">${s.f.map(row).join("")}</table>`).join("")}${C.ktp?`<div style="margin-top:12px">${r.ktp&&(r.ktp.path||r.ktp.data)?(dmRo()?"🔒 Foto KTP hanya bisa dilihat admin":`<button data-dmk="1" class="g">🪪 Lihat foto KTP</button>`):"Foto KTP belum ada"}</div>`:""}`).querySelector("[data-dmk]")?.addEventListener("click",()=>dmFoto(r))}
async function dmSave(){if(dmBusy)return;const t=dmTab,C=DMC[t],f=dmF[t],fs=dmFields(t),V=k=>String(f[k]==null?"":f[k]).trim(),miss=[],bad=[];
mn.querySelectorAll("[data-dmf]").forEach(e=>{e.style.borderColor=""});
fs.forEach(([k,l,ty,rq])=>{if(rq&&!V(k)){miss.push(l);const e=mn.querySelector(`[data-dmf="${k}"]`);if(e)e.style.borderColor="#dc2626"}});
if(C.ktp&&!dmPend[t]&&!(f.ktp&&(f.ktp.path||f.ktp.data)))miss.push("Foto KTP");
if(miss.length){alert("Lengkapi dulu data berikut:\n• "+miss.join("\n• "));return}
if(V("nik")&&!/^\d{16}$/.test(V("nik")))bad.push("NIK harus 16 digit angka");
["hp","dhp"].forEach(k=>{if(V(k)){const n=V(k).replace(/\D/g,"").length;if(n<9||n>15||/[^\d+\-\s()]/.test(V(k)))bad.push(dmLabel(t,k)+" tidak valid")}});
if(V("email")&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(V("email")))bad.push("Format email tidak valid");
const ed=dmEi[t];if(S.dm[t].some((r,i)=>i!==ed&&String(r.id).toLowerCase()===V("id").toLowerCase()))bad.push("ID "+V("id")+" sudah dipakai");
if(C.ktp&&V("nik")&&["pic","tkg"].some(x=>S.dm[x].some((r,i)=>!(x===t&&i===ed)&&r.nik===V("nik"))))bad.push("NIK ini sudah terdaftar (PIC/Tukang)");
if(bad.length){alert("Periksa kembali:\n• "+bad.join("\n• "));return}
let ktp=f.ktp||null;
if(dmPend[t]){dmBusy=true;try{if(dmOn()){const path=t+"/"+(crypto.randomUUID?crypto.randomUUID():Date.now()+"-"+Math.random().toString(36).slice(2))+".jpg",r=await window.db.storage.from("ktp").upload(path,dmPend[t].blob,{contentType:"image/jpeg",upsert:false});if(r.error)throw new Error(/bucket not found/i.test(r.error.message||"")?"Bucket 'ktp' belum dibuat. Jalankan supabase/data-master.sql di Supabase.":/row-level|unauthor|not allowed|forbidden|403/i.test(r.error.message||"")?"Tidak punya izin (hanya admin).":r.error.message);ktp={path,nama:dmPend[t].nama,tgl:today()}}else ktp={data:await dmBlobUrl(dmPend[t].blob),nama:dmPend[t].nama,tgl:today()}}catch(e){dmBusy=false;alert("Foto KTP gagal diunggah: "+(e.message||"gagal"));return}dmBusy=false}
const old=ed>=0?S.dm[t][ed]:null;if(old&&old.ktp&&old.ktp.path&&(!ktp||ktp.path!==old.ktp.path)&&window.db)Promise.resolve(window.db.storage.from("ktp").remove([old.ktp.path])).catch(()=>{});
const rec={};fs.forEach(([k])=>{rec[k]=V(k)});if(C.ktp)rec.ktp=ktp;
if(ed>=0)S.dm[t][ed]=rec;else S.dm[t].push(rec);
dmEi[t]=-1;dmOpen[t]=false;dmF[t]={};dmPend[t]=null;save();render()}
mn.addEventListener("click",e=>{if(cur!=="data")return;const b=e.target.closest("[data-dm]");if(!b)return;const a=b.dataset.dm,t=dmTab,i=+b.dataset.i;
if(a==="new"){dmOpen[t]=true;render()}
else if(a==="tab"){dmTab=b.dataset.t;dmQ="";render()}
else if(a==="save")dmSave();
else if(a==="cancel"){dmEi[t]=-1;dmOpen[t]=false;dmF[t]={};dmPend[t]=null;render()}
else if(a==="e"){dmEi[t]=i;dmF[t]={...S.dm[t][i]};dmPend[t]=null;render();mn.scrollIntoView({behavior:"smooth"});window.scrollTo(0,0)}
else if(a==="d"){const r=S.dm[t][i];if(!r||!confirm("Hapus data "+r.nama+"?"))return;if(r.ktp&&r.ktp.path&&window.db)Promise.resolve(window.db.storage.from("ktp").remove([r.ktp.path])).catch(()=>{});S.dm[t].splice(i,1);if(dmEi[t]===i){dmEi[t]=-1;dmF[t]={}}save();render()}
else if(a==="v")dmLihat(i);
else if(a==="k"&&S.dm[t][i])dmFoto(S.dm[t][i])});
mn.addEventListener("input",e=>{if(cur!=="data")return;const t=e.target;if(t.id==="mq"){const p=t.selectionStart;dmQ=t.value;render();const n=document.getElementById("mq");if(n){n.focus();n.setSelectionRange(p,p)}return}
const k=t.dataset.dmf;if(!k)return;dmF[dmTab][k]=k==="nik"?t.value.replace(/\D/g,"").slice(0,16):t.value;if(k==="nik"&&t.value!==dmF[dmTab][k])t.value=dmF[dmTab][k]});
mn.addEventListener("change",e=>{if(cur!=="data")return;const t=e.target,k=t.dataset.dmf;if(k){dmF[dmTab][k]=t.value;return}
if(!t.matches||!t.matches("[data-dmfile]"))return;const fl=t.files&&t.files[0],T=dmTab,inf=()=>{const x=document.getElementById("dmfi");if(x)x.textContent=dmPend[T]?"Siap diunggah: "+dmPend[T].nama+" ("+Math.max(1,Math.round(dmPend[T].blob.size/1024))+" KB)":"Belum ada foto KTP. Wajib diunggah."};
if(!fl){dmPend[T]=null;inf();return}
if(!/^image\//.test(fl.type)&&!/\.(jpe?g|png|webp|bmp)$/i.test(fl.name)){alert("File harus berupa foto (JPG atau PNG).");t.value="";return}
if(fl.size>25*1048576){alert("Foto terlalu besar (maks. 25 MB).");t.value="";return}
dmKompres(fl).then(bl=>{dmPend[T]={blob:bl,nama:fl.name};inf()}).catch(er=>{dmPend[T]=null;t.value="";alert(er.message);inf()})});
