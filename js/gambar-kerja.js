/* ============ GAMBAR KERJA — menu "Daftar Project" ============
   Menambah isian "GAMBAR KERJA" di samping "PENAWARAN (PDF)" (popup & tabel).
   File: PDF atau gambar (JPG/PNG/WEBP), maks. 20 MB, disimpan di Supabase Storage (bucket privat "gambar-kerja").
   Data project hanya menyimpan info singkat: project.gk = { path, nama, size, tgl, tipe }.
   Admin: unggah / ganti / hapus.  Admin & staff: Lihat, Simpan, Cetak.
   Jalankan supabase/gambar-kerja.sql sekali di Supabase. Dimuat SETELAH penawaran.js. */
(function () {
  "use strict";
  if (window.__jalurGambarKerja) return;
  window.__jalurGambarKerja = true;
  var C = window.JALUR_CONFIG || {}, BUCKET = "gambar-kerja";
  var SBU = (C.SUPABASE_URL || "").replace(/\/+$/, ""), SBK = C.SUPABASE_ANON_KEY || "";
  var ON = !C.LOCAL_MODE && !!(SBU && SBK), MAX = 20 * 1024 * 1024, MAXTXT = "20 MB";
  var TYPES = { "application/pdf": "pdf", "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
  var mn = document.getElementById("mn");
  if (!mn) return;
  var pending = null;

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function isAdmin() { var s = window.JALUR && window.JALUR.session; return !!(s && s.role === "admin"); }
  function sz(n) { return n >= 1048576 ? (n / 1048576).toFixed(1).replace(".", ",") + " MB" : Math.max(1, Math.round(n / 1024)) + " KB"; }
  function uid() { return (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : Date.now() + "-" + Math.random().toString(36).slice(2); }
  function today() { return new Date().toISOString().slice(0, 10); }
  function curNow() { try { return cur; } catch (e) { return ""; } }
  function typeOf(f) {
    if (TYPES[f.type]) return f.type;
    var m = /\.(pdf|jpe?g|png|webp)$/i.exec(f.name || "");
    if (!m) return "";
    var e = m[1].toLowerCase();
    return e === "pdf" ? "application/pdf" : e === "png" ? "image/png" : e === "webp" ? "image/webp" : "image/jpeg";
  }
  function token() {
    if (!window.JALUR || !window.JALUR.token) return Promise.reject(new Error("Belum login"));
    return window.JALUR.token().then(function (t) { if (!t) throw new Error("Belum login"); return t; });
  }
  function sb(method, path, body, headers) {
    return token().then(function (t) {
      var h = Object.assign({ apikey: SBK, Authorization: "Bearer " + t }, headers || {});
      return fetch(SBU + "/storage/v1" + path, { method: method, headers: h, body: body });
    });
  }
  function fail(r) {
    return r.text().then(function (t) {
      var m = ""; try { var j = JSON.parse(t); m = j.message || j.error || ""; } catch (e) {}
      if (r.status === 404 || /bucket not found/i.test(m)) m = "Bucket 'gambar-kerja' belum dibuat. Jalankan supabase/gambar-kerja.sql.";
      else if (r.status === 401 || r.status === 403 || /row-level security/i.test(m)) m = "Tidak punya izin (hanya admin yang boleh mengunggah).";
      throw new Error(m || ("HTTP " + r.status));
    });
  }
  function upload(file) {
    var tipe = typeOf(file), path = uid() + "." + TYPES[tipe];
    return sb("POST", "/object/" + BUCKET + "/" + path, file, { "Content-Type": tipe, "x-upsert": "false" })
      .then(function (r) { if (!r.ok) return fail(r); return { path: path, nama: file.name, size: file.size, tgl: today(), tipe: tipe }; });
  }
  function removeFile(key) { return sb("DELETE", "/object/" + BUCKET + "/" + key).catch(function () {}); }
  function signed(key, download) {
    return sb("POST", "/object/sign/" + BUCKET + "/" + key, JSON.stringify({ expiresIn: 300 }), { "Content-Type": "application/json" })
      .then(function (r) { return r.ok ? r.json() : fail(r); })
      .then(function (j) {
        var s = j.signedURL || j.signedUrl || "";
        var u = /^https?:/.test(s) ? s : (s.indexOf("/storage/v1") === 0 ? SBU + s : SBU + "/storage/v1" + s);
        return download ? u + (u.indexOf("?") < 0 ? "?" : "&") + "download=" + encodeURIComponent(download) : u;
      });
  }
  function findGK(key) { for (var i = 0; i < S.projects.length; i++) { var g = S.projects[i].gk; if (g && g.path === key) return g; } return null; }
  function aksi(mode, key) {
    var g = findGK(key) || {}, w = mode === "simpan" ? null : window.open("", "_blank");
    signed(key, mode === "simpan" ? (g.nama || "gambar-kerja") : "").then(function (u) {
      if (mode === "simpan") { var a = document.createElement("a"); a.href = u; a.download = g.nama || "gambar-kerja"; document.body.appendChild(a); a.click(); a.remove(); return; }
      if (!w) { alert("Pop-up diblokir browser. Izinkan pop-up untuk situs ini lalu coba lagi."); return; }
      if (mode === "cetak" && /^image\//.test(g.tipe || "")) {
        w.document.write("<!doctype html><title>" + esc(g.nama || "Gambar kerja") + "</title><style>body{margin:0}img{max-width:100%;display:block;margin:0 auto}@page{margin:8mm}</style><img src=\"" + u + "\" onload=\"setTimeout(function(){window.print()},200)\">");
        w.document.close();
      } else w.location.href = u;
    }).catch(function (e) { if (w) w.close(); alert("Gagal membuka gambar kerja: " + e.message); });
  }

  function fieldInfo() {
    if (!ON) return "Server belum disetel (config.js)";
    if (pending) return "Dipilih: " + esc(pending.name) + " (" + sz(pending.size) + ") · diunggah saat disimpan";
    var p = (typeof form === "object" && form) ? form.gk : null;
    if (p && p.nama) return "Saat ini: " + esc(p.nama) + " · pilih file baru untuk mengganti";
    return "Maks. " + MAXTXT + ", format PDF / JPG / PNG / WEBP";
  }
  function cellHtml(r, i) {
    var g = r && r.gk, L = 'style="color:#2563eb;font-weight:600;text-decoration:none;margin-right:8px"';
    if (!g || !g.path) return '<span style="color:var(--mu)">—</span>';
    return '<div style="white-space:nowrap"><a href="#" data-gka="lihat" data-gkk="' + esc(g.path) + '" title="' + esc(g.nama) + '" ' + L + '>📐 Lihat</a><a href="#" data-gka="simpan" data-gkk="' + esc(g.path) + '" ' + L + '>Simpan</a>' +
      (/^image\//.test(g.tipe || "") ? '<a href="#" data-gka="cetak" data-gkk="' + esc(g.path) + '" ' + L + '>Cetak</a>' : "") + '</div>' +
      '<div style="font-size:11px;color:var(--mu);max-width:170px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(g.nama) + '</div>' +
      (isAdmin() ? '<a href="#" data-gkx="' + i + '" title="Hapus file ini" style="font-size:11px;color:#dc2626;text-decoration:none">hapus file</a>' : "");
  }
  function inject() {
    if (curNow() !== "projects") { pending = null; return; }
    var fm = document.getElementById("fm");
    if (fm && !fm.querySelector(".gk-fld")) {
      var anchor = fm.querySelector(".pdf-fld") || (fm.querySelector('input[data-k="budget"]') || {}).closest && fm.querySelector('input[data-k="budget"]').closest("label");
      if (anchor) {
        var n = document.createElement("label"); n.className = "gk-fld";
        n.innerHTML = 'GAMBAR KERJA<input type="file" accept="application/pdf,image/jpeg,image/png,image/webp,.pdf,.jpg,.jpeg,.png,.webp" data-gkin' + (ON ? "" : " disabled") + '>' +
          '<small class="gk-info" style="color:var(--mu);font-size:11px">' + fieldInfo() + '</small>';
        anchor.insertAdjacentElement("afterend", n);
      }
    }
    var tb = mn.querySelector(".tw table");
    if (tb && !tb.classList.contains("gk-done") && (tb.classList.contains("pdf-done") || !window.__jalurPenawaran)) {
      tb.classList.add("gk-done");
      var hr = tb.rows[0], at = -1, c;
      for (c = 0; c < hr.cells.length; c++) if (/^PENAWARAN/i.test(hr.cells[c].textContent.trim())) { at = c; break; }
      if (at < 0) for (c = 0; c < hr.cells.length; c++) if (/^TOTAL PROJECT/i.test(hr.cells[c].textContent.trim())) { at = c; break; }
      if (at < 0) return;
      var th = document.createElement("th"); th.textContent = "GAMBAR KERJA"; hr.cells[at].insertAdjacentElement("afterend", th);
      for (var i = 1; i < tb.rows.length; i++) {
        var row = tb.rows[i];
        if (row.cells.length <= at || row.cells[0].classList.contains("em")) continue;
        var td = document.createElement("td"); td.innerHTML = cellHtml(S.projects[i - 1], i - 1);
        row.cells[at].insertAdjacentElement("afterend", td);
      }
    }
  }
  function info() { var e = mn.querySelector(".gk-info"); if (e) e.innerHTML = fieldInfo(); }
  new MutationObserver(inject).observe(mn, { childList: true, subtree: true });
  inject();

  mn.addEventListener("change", function (e) {
    var t = e.target; if (!t || !t.matches || !t.matches("[data-gkin]")) return;
    var f = t.files && t.files[0]; pending = null;
    if (f) {
      if (!typeOf(f)) { alert("File harus berformat PDF, JPG, PNG, atau WEBP."); t.value = ""; }
      else if (f.size > MAX) { alert("Ukuran file maksimal " + MAXTXT + " (file ini " + sz(f.size) + ")."); t.value = ""; }
      else pending = f;
    }
    info();
  });

  mn.addEventListener("click", function (e) {
    var t = e.target; if (!t || !t.closest) return;
    var v = t.closest("[data-gka]");
    if (v) { e.preventDefault(); aksi(v.dataset.gka, v.dataset.gkk); return; }
    if (curNow() !== "projects") return;
    var x = t.closest("[data-gkx]");
    if (x) {
      e.preventDefault();
      var i = +x.dataset.gkx, p = S.projects[i];
      if (!p || !p.gk || !isAdmin()) return;
      if (!confirm("Hapus file gambar kerja \"" + p.gk.nama + "\"?")) return;
      var key = p.gk.path; p.gk = ""; if (ei === i) form.gk = "";
      save(); removeFile(key); render(); return;
    }
    if (t.closest("#cn,[data-e]")) pending = null;
    var del = t.closest("[data-d]");
    if (del) {
      var pj = S.projects[+del.dataset.d];
      if (pj && pj.gk && pj.gk.path) setTimeout(function () { if (S.projects.indexOf(pj) < 0) removeFile(pj.gk.path); }, 0);
      return;
    }
    var sv = t.closest("#sv");
    if (sv && !sv.dataset.gkok && pending) {
      e.stopImmediatePropagation(); e.preventDefault();
      var kd = (form.kode || "").trim(), nm = (form.nama || "").trim();
      if (!kd || !nm || form.budget === "" || form.budget == null) { alert("Kode ID, Nama Customer, dan Total Project wajib diisi"); return; }
      if (S.projects.some(function (p, j) { return j !== ei && p.nama === nm; })) { alert("Nama customer sudah ada"); return; }
      if (typeof pjCheck === "function") { var pm = pjCheck(); if (pm) { alert(pm); return; } }
      var old = (ei >= 0 && S.projects[ei] && S.projects[ei].gk) || null;
      sv.disabled = true; var si = mn.querySelector(".gk-info"); if (si) si.textContent = "Mengunggah gambar kerja…";
      upload(pending).then(function (meta) {
        form.gk = meta; pending = null; sv.disabled = false; sv.dataset.gkok = "1";
        sv.click();
        if (old && old.path && old.path !== meta.path) removeFile(old.path);
      }).catch(function (err) { sv.disabled = false; info(); alert("Gagal mengunggah gambar kerja: " + err.message + "\n\nData project belum disimpan."); });
    }
  }, true);
})();
