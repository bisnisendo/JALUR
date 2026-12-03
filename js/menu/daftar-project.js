/* MENU: Daftar Project
   Dipecah dari app.js lama. Semua file js/ berbagi satu lingkup global, urutan muatnya ada di index.html. */
function nextKode(){const n=S.projects.reduce((a,p)=>{const m=/^PRJ-(\d+)$/.exec(p.kode||'');return m?Math.max(a,+m[1]):a},0)+1;return 'PRJ-'+String(n).padStart(3,'0')}
function renameCust(o,n){S.rapf.forEach(r=>{if(r.project===o)r.project=n});S.rap.forEach(r=>{if(r.project===o)r.project=n});S.rapa.forEach(r=>{if(r.project===o)r.project=n});S.tlc.forEach(r=>{if(r.project===o)r.project=n});['input','output','adj'].forEach(k=>S[k].forEach(r=>{if(r.customer===o)r.customer=n}));[S.keg,S.lem].forEach(L=>L.forEach(r=>{if(r.proyek===o)r.proyek=n}))}
M.projects={t:"Daftar Project",f:[{k:"kode",l:"Kode ID",t:"text",d:()=>nextKode()},{k:"nama",l:"Nama Customer",t:"text"},{k:"alamat",l:"Alamat Project",t:"text"},{k:"jenis",l:"Jenis Project (mis. Kitchenset)",t:"text"},{k:"pic",l:"PIC",t:"search",src:()=>picNames()},{k:"budget",l:"Total Project (Rp)",t:"number",m:1}]};
S.projects.forEach((p,i)=>{if(!p.kode)p.kode="PRJ-"+String(i+1).padStart(3,"0");if(p.alamat==null)p.alamat=""});
save();
