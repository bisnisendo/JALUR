/* MENU: Output Barang (+ pendaftaran form Input/Output ke M)
   Dipecah dari app.js lama. Semua file js/ berbagi satu lingkup global, urutan muatnya ada di index.html. */
function fixOut(out,A){if(!out)return A;
const isN=c=>c.jenis&&c.jenis!=='Material',mt=A.find(x=>x.k==='material'),tk=A.find(x=>x.k==='toko'),al=A.find(x=>x.k==='alokasi'),oS=mt.src,oO=mt.on,rapJ=c=>{const f=S.rapa.find(x=>x.project===c.customer),j=c.jenis==='Jasa'?'jasa':'oper';return f?f.items.filter(r=>jn(r)===j):[]};
mt.l=c=>({Jasa:'Nama Jasa',Operasional:'Nama Kegiatan'}[c.jenis]||'Barang Material');
mt.src=()=>isN(form)?[...new Set(rapJ(form).map(r=>r.material))]:oS();
mt.on=c=>{if(!isN(c))return oO(c);const r=rapJ(c).find(x=>x.material===c.material);if(r){c.satuan=r.satuan;c.harga=r.harga;c.toko=r.ket||''}};
tk.l=c=>isN(c)?'Keterangan':'Toko';al.o=c=>isN(c)?['Project']:['Project','Umum'];
return A}
M.input={t:"Input Barang",f:sf("input")};
M.output={t:"Output Barang",f:sf("output")};
