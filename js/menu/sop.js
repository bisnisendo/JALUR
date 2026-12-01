/* MENU: SOP
   Dipecah dari app.js lama. Semua file js/ berbagi satu lingkup global, urutan muatnya ada di index.html. */
const PGJ="FORM PENGAJUAN ALAT";
const SPF=["SOP PEKERJA / TEAM","SOP PRODUKSI","SOP INSTALASI","SOP LEMBURAN","SOP KENDARAAN","SOP PEMAKAIAN ALAT","SOP KEBERSIHAN","SOP LAPORAN","SOP GAJIAN / KASBON",PGJ];
S.sop=(S.sop||[]).map(r=>{const k="SOP "+String(r.kategori||"").toUpperCase();return{id:r.id||uid(),kategori:SPF.includes(r.kategori)?r.kategori:SPF.includes(k)?k:r.kategori,judul:r.judul,versi:r.versi||"",ket:r.ket||""}});
let spf=null,spe=null;
const newSP=()=>({judul:"",versi:"1.0",ket:""});
let spform=newSP();
sd.addEventListener("click",e=>{const n=e.target.closest(".nav");if(n&&n.dataset.id==="sop"){spf=null;spe=null;spq="";spform=newSP()}},true);
function spPage(){if(!spf)return `<h1>${tile("sop","sop")}SOP</h1><div style="margin-bottom:14px"><input id="spq" placeholder="Cari nama SOP..." value="${qa(spq)}" style="max-width:340px"></div><div class="fg">${spAll().map((n,i)=>[n,i]).filter(([n])=>!spq||n.toLowerCase().includes(spq.toLowerCase())).map(([n,i])=>{const cu=i>=SPF.length,has=S.spt&&S.spt[n]!==undefined?S.spt[n].trim():S.sop.some(r=>r.kategori===n);return `<div class="fc" data-sp="o" data-f="${i}">${cu?`<button class="ic d" data-spn="del" data-n="${qa(n)}" title="Hapus folder" style="color:var(--rd)">${ico("del")}</button>`:""}<div class="fn">${FSV} ${esc(n)}</div><div class="fs">${n===PGJ?S.pengajuan.length+" pengajuan":has?"Sudah ada tulisan":"Belum ada tulisan"}</div></div>`}).join("")}${spadd?`<div class="fc" style="cursor:default"><input id="spnew" placeholder="Nama folder, mis. SOP KESELAMATAN"><div style="display:flex;gap:8px;margin-top:10px"><button data-spn="ok">Simpan</button><button class="g" data-spn="no">Batal</button></div></div>`:`<div class="fc" data-spn="add" style="border-style:dashed;display:flex;align-items:center;justify-content:center;color:var(--ac);font-weight:700;min-height:72px">＋ Tambah folder SOP</div>`}</div>`;
if(spf===PGJ)return matPage();S.spt=S.spt||{};let txt=S.spt[spf];if(txt===undefined)txt=S.sop.filter(r=>r.kategori===spf).map((r,i)=>(i+1)+". "+r.judul+(r.ket?" - "+r.ket:"")).join("\n");
return `<div><button data-sp="bk" title="Kembali">←</button></div><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin:14px 0"><div style="display:flex;gap:10px;align-items:center;font-size:18px;font-weight:800;color:var(--ac)">${FSV} ${esc(spf)}</div><button data-spp="1">${ico("printer")} Cetak</button></div><div class="box" style="padding:18px 22px"><textarea id="spt" data-spt="1" placeholder="Tulis poin penting ${qa(spf)} di sini..." style="display:block;width:100%;min-height:65vh;box-sizing:border-box;padding:0 4px;border:0;outline:0;resize:vertical;background-color:var(--sf);color:var(--tx);font:15px/27px system-ui,-apple-system,'Segoe UI',sans-serif;background-image:repeating-linear-gradient(to bottom,transparent 0,transparent 26px,var(--bd) 26px,var(--bd) 27px);background-attachment:local">\n${esc(txt)}</textarea></div>`}
mn.addEventListener("input",e=>{if(cur==="sop"&&e.target.dataset.spt&&spf){S.spt[spf]=e.target.value;save()}});
mn.addEventListener("click",e=>{if(cur!=="sop"||!spf)return;if(!e.target.closest("[data-spp]"))return;const t=document.getElementById("spt").value;document.getElementById("pr").innerHTML=`<div style="font-family:Arial,Helvetica,sans-serif;color:#0f1e3d"><div style="font-weight:700;font-size:22px">${esc(spf)}</div><div style="font-size:12px;color:#475569;margin:4px 0 14px">${dStr()}</div><div style="white-space:pre-wrap;font-size:12.5px;line-height:1.7">${esc(t)}</div></div>`;const ot=document.title;document.title=" ";window.print();document.title=ot});
mn.addEventListener("input",e=>{if(cur!=="sop")return;const k=e.target.dataset.spf;if(k)spform[k]=e.target.value});
mn.addEventListener("click",e=>{if(cur!=="sop")return;if(e.target.closest("[data-spn]"))return;const b=e.target.closest("[data-sp]");if(!b)return;const a=b.dataset.sp;
if(a==="o"){spf=spAll()[+b.dataset.f];spe=null;spform=newSP()}
else if(a==="bk"){spf=null;spe=null;spform=newSP()}
else if(a==="save"){if(!(spform.judul||"").trim()){alert("Isi judul SOP dulu");return}const x={...spform,kategori:spf};if(spe){const i=S.sop.findIndex(y=>y.id===spe);x.id=spe;S.sop[i]=x}else{x.id=uid();S.sop.push(x)}spform=newSP();spe=null}
else if(a==="cancel"){spform=newSP();spe=null}
else if(a==="e"){const r=S.sop.find(y=>y.id===b.dataset.id);if(!r)return;spform={judul:r.judul,versi:r.versi||"",ket:r.ket||""};spe=r.id;scrollTo(0,0)}
else if(a==="d"){if(!confirm("Hapus SOP ini?"))return;S.sop=S.sop.filter(y=>y.id!==b.dataset.id);if(spe===b.dataset.id){spform=newSP();spe=null}}
else return;
save();render()});
const spAll=()=>[...SPF,...(S.spfl||[])];
let spadd=false;
mn.addEventListener("click",e=>{if(cur!=="sop")return;const b=e.target.closest("[data-spn]");if(!b)return;const a=b.dataset.spn;
if(a==="add")spadd=true;
else if(a==="no")spadd=false;
else if(a==="ok"){const v=(document.getElementById("spnew").value||"").trim().toUpperCase();if(!v){alert("Isi nama folder dulu");return}const nm=v.startsWith("SOP")?v:"SOP "+v;if(spAll().includes(nm)){alert("Nama folder sudah ada");return}S.spfl=S.spfl||[];S.spfl.push(nm);spadd=false}
else if(a==="del"){const nm=b.dataset.n;if(!confirm('Hapus folder "'+nm+'" beserta tulisannya?'))return;S.spfl=(S.spfl||[]).filter(x=>x!==nm);if(S.spt)delete S.spt[nm];S.sop=S.sop.filter(r=>r.kategori!==nm)}
else return;
save();render();if(spadd){const i=document.getElementById("spnew");if(i)i.focus()}});
mn.addEventListener("keydown",e=>{if(cur==="sop"&&e.target.id==="spnew"&&e.key==="Enter"){const k=document.querySelector('[data-spn="ok"]');if(k)k.click()}});
let spq="";
mn.addEventListener("input",e=>{if(cur!=="sop"||e.target.id!=="spq")return;const t=e.target,p=t.selectionStart;spq=t.value;render();const i=document.getElementById("spq");if(i){i.focus();i.setSelectionRange(p,p)}});
