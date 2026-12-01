/* MENU: Investasi
   Dipecah dari app.js lama. Semua file js/ berbagi satu lingkup global, urutan muatnya ada di index.html. */
const projOpt=()=>["Umum",...projNames()];
M.investasi={t:"Investasi",f:[{k:"nama",l:"Nama Investasi",t:"text"},{k:"tgl",l:"Tanggal",t:"date"},{k:"kategori",l:"Kategori",t:"select",o:["Mesin","Peralatan","Kendaraan","Bangunan","Lainnya"]},{k:"nilai",l:"Nilai (Rp)",t:"number",m:1},{k:"ket",l:"Keterangan",t:"text"}]};
