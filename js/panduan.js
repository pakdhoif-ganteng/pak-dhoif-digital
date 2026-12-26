/* panduan.js — menu Panduan. Isi bawaan ada di sini supaya langsung tampil; panduan tulisan admin (tabel Panduan) menyusul dari server.
   Susunan: [ikon, judul, [langkah…], '#/halaman', 'Tulisan tombol']. *kata* di dalam langkah dicetak tebal. */
'use strict';
const PDN_HP = ['smartphone', 'Memasang aplikasi di layar utama HP', ['Android: buka situs ini di Chrome, tekan menu titik tiga, lalu *Tambahkan ke layar utama*.', 'iPhone: buka situs ini di Safari, tekan tombol *Bagikan*, lalu *Tambah ke Layar Utama*.', 'Buka lewat ikonnya seperti aplikasi biasa.']];
const PDN_TEMA = ['moon', 'Tampilan terang atau gelap', ['Tekan tombol bergambar bulan di bagian atas atau di menu untuk memakai tampilan gelap.', 'Tekan lagi (sekarang bergambar matahari) untuk kembali terang.', 'Pilihan ini tersimpan di perangkat yang Anda pakai.']];
const PDN_BAGI = ['share-2', 'Membagikan produk ke media sosial', ['Buka *Katalog*. Di bawah setiap produk ada tombol WhatsApp, Facebook, Instagram, dan TikTok.', 'Di HP: tekan *Kirim foto + tautan*, lalu pilih aplikasi dan penerimanya. Foto dan tautan produk terkirim bersama.', 'Di komputer: tekan *Salin foto & buka WhatsApp*, pilih penerimanya, lalu tekan Ctrl + V di kolom pesan dan kirim.', '*Instagram* dan *TikTok*: tekan *Simpan foto* dan *Salin teks*, lalu unggah di aplikasinya dan tempel teksnya.', 'Siapa saja boleh membagikan, tanpa perlu akun.'], '#/katalog', 'Buka katalog'];
const PDN_PIN = (r, l) => ['shield-check', 'PIN keamanan', ['Buka *' + l + '*, bagian *PIN keamanan*, lalu tekan *Pasang PIN*.', 'Isi 6 angka yang tidak mudah ditebak dan kata sandi akun Anda.', 'PIN diminta setiap aplikasi dibuka, dan setelah lama tidak dipakai. Lamanya diatur di *Kunci otomatis*.', 'Meninggalkan perangkat sebentar? Tekan *Kunci* di menu.', 'Lupa PIN? Tekan *Lupa PIN* di layar PIN. Tautan untuk menghapusnya dikirim ke email akun dan berlaku 30 menit.'], r, 'Atur PIN'];
const PANDUAN = {
  umum: [
    ['Akun', [
      ['user-plus', 'Mendaftar menjadi member', ['Tekan *Daftar*, lalu isi nama, email, nomor WhatsApp, dan kata sandi. Bila tersedia, Anda juga bisa mendaftar dengan akun Google.', 'Baca dan centang semua ketentuan member.', 'Buka email Anda, lalu klik tautan verifikasi. Periksa folder spam bila belum terlihat.', 'Tunggu admin memeriksa. Hasilnya tampil di halaman *Status* dan dikirim lewat pemberitahuan.'], '#/daftar', 'Daftar sekarang'],
      ['log-in', 'Masuk ke akun', ['Tekan *Member Area*, lalu pilih *Login dengan Google* atau *Masuk dengan Email*.', '*Masuk dengan PIN* bisa dipakai setelah Anda pernah masuk di perangkat itu dan memasang PIN di *Profil*.', 'Email yang pernah masuk ditampilkan supaya tidak perlu diketik lagi. Di perangkat umum, tekan *Hapus semua* setelah selesai.', 'Salah kata sandi 5 kali? Tunggu 15 menit, lalu coba lagi.'], '#/masuk', 'Buka Member Area'],
      ['key-round', 'Lupa kata sandi', ['Buka halaman *Lupa sandi*, lalu isi email akun Anda.', 'Klik tautan yang dikirim ke email itu. Tautan berlaku 30 menit dan sekali pakai.', 'Buat kata sandi baru, minimal 8 karakter berisi huruf dan angka.'], '#/lupa', 'Lupa sandi']
    ]],
    ['Belanja', [
      ['shopping-bag', 'Membeli kelas atau produk', ['Cari di *Katalog*, lalu buka halamannya. Geser fotonya bila lebih dari satu.', 'Punya kupon? Isi kodenya sebelum memesan. Potongannya langsung terlihat.', 'Tekan *Daftar Sekarang* atau *Beli Sekarang*. Anda perlu masuk sebagai member.', 'Transfer ke rekening atau QRIS yang tampil di *Pesanan*, lalu unggah buktinya di halaman yang sama.', 'Setelah admin menyetujui, kelas atau berkasnya langsung bisa dibuka.'], '#/katalog', 'Buka katalog'],
      ['key', 'Menukar kode akses', ['Punya kode dari admin atau hadiah? Buka *Member Area*, lalu tekan *Punya Kode Akses? Redeem di sini*.', 'Ketik kodenya, lalu tekan *Tukar kode*. Anda perlu masuk sebagai member yang sudah disetujui.', 'Kelas atau produknya langsung terbuka di menu *Kelas*.'], '#/tukar-kode', 'Tukar kode'],
      PDN_BAGI,
      ['badge-check', 'Memeriksa keaslian sertifikat dan kwitansi', ['Pindai kode QR di dokumennya, atau buka halaman *Cek sertifikat* / *Cek kwitansi* di bagian bawah situs.', 'Masukkan nomor yang tertulis di dokumen.', 'Halaman itu menampilkan apakah dokumennya asli dan masih berlaku.'], '#/sertifikat', 'Cek sertifikat']
    ]],
    ['Bantuan', [
      ['headset', 'Bertanya kepada CS atau admin', ['Tekan *Tanya CS* di pojok kanan bawah, lalu tulis pertanyaan Anda. Jawabannya otomatis, kapan saja.', 'Perlu dibantu orang? Buka *Kontak*, lalu kirim pesan atau tekan *Chat WhatsApp*.', 'Jangan menulis kata sandi atau PIN di percakapan.'], '#/kontak', 'Hubungi admin'],
      ['messages-square', 'Bergabung ke grup komunitas', ['Grup ini khusus member yang sudah disetujui admin.', 'Masuk ke akun Anda, buka *Kontak* atau *Layanan*, lalu tekan *Gabung Grup Sekarang*.', 'Jangan menyebarkan tautan grupnya.'], '#/kontak', 'Buka Kontak'],
      PDN_HP, PDN_TEMA
    ]]
  ],
  member: [
    ['Belajar', [
      ['circle-play', 'Mulai belajar', ['Buka *Kelas*, lalu pilih kelas Anda.', 'Tonton episodenya atau baca dokumennya, lalu tandai selesai.', 'Progres tersimpan otomatis dan bisa dilanjutkan dari perangkat lain.'], '#/m/kelas', 'Buka Kelas'],
      ['clipboard-list', 'Mengerjakan kuis', ['Buka kuis dari ruang belajar. Waktu dan jumlah percobaannya tertulis di sana.', 'Waktu berjalan sejak kuis dimulai, jadi siapkan diri dan koneksi internet dulu.', 'Tekan *Kumpulkan* bila sudah selesai. Pilihan ganda langsung dinilai, esai dinilai admin.', 'Semua nilai ada di *Rapor*.'], '#/m/rapor', 'Buka Rapor'],
      ['award', 'Mendapatkan sertifikat', ['Selesaikan semua episode kelas.', 'Capai nilai minimal di setiap kuis. Yang masih kurang tertulis di *Rapor*.', 'Sertifikat terbit otomatis. Tekan *Unduh sertifikat* di *Rapor*.'], '#/m/rapor', 'Buka Rapor'],
      ['calendar-check', 'Absensi sesi live', ['Buka *Absensi* untuk melihat jadwal dan tautan sesinya.', 'Saat sesi berlangsung, masukkan kode yang dibagikan pengajar, lalu tekan *Saya hadir*.', 'Kode hanya berlaku pada jam sesi.'], '#/m/absensi', 'Buka Absensi']
    ]],
    ['Pesanan', [
      ['receipt-text', 'Membayar dan mengirim bukti', ['Buka *Pesanan*, lalu pilih tagihan yang dibayar. Satu bukti bisa untuk beberapa tagihan.', 'Transfer ke rekening atau QRIS yang tampil di halaman itu.', 'Unggah foto atau PDF buktinya, paling besar 5 MB.', 'Tunggu admin memeriksa. Bila ditolak, alasannya tertulis dan bukti bisa dikirim ulang.'], '#/m/pesanan', 'Buka Pesanan'],
      ['refresh-cw', 'Kelas bulanan', ['Tagihan bulan berikutnya muncul di *Pesanan*.', 'Bayar sebelum jatuh tempo supaya akses kelas tidak terputus.', 'Bila akses sudah habis, bayar tagihannya. Progres belajar Anda tetap tersimpan.'], '#/m/pesanan', 'Buka Pesanan'],
      ['download', 'Mengunduh produk dan kwitansi', ['Produk: buka *Kelas*, pilih tab *Produk*, lalu tekan *Unduh*. Bisa diulang kapan saja.', 'Kwitansi: buka *Pesanan*, lalu tekan *Kwitansi* pada tagihan yang sudah lunas.'], '#/m/kelas', 'Buka Kelas'],
      PDN_BAGI
    ]],
    ['Akun', [
      PDN_PIN('#/m/profil', 'Profil'),
      ['user', 'Mengubah data diri dan kata sandi', ['Buka *Profil*, ubah nama atau nomor WhatsApp, lalu tekan *Simpan*.', 'Kata sandi diganti di bagian *Ganti kata sandi*.', 'Ponsel hilang? Tekan *Keluar dari semua perangkat* di halaman yang sama.', 'Email tidak bisa diubah sendiri. Hubungi admin.'], '#/m/profil', 'Buka Profil'],
      ['message-square-quote', 'Menulis testimoni', ['Buka *Testimoni*, pilih kelas atau produknya, beri bintang, lalu tulis pengalaman Anda.', 'Testimoni tampil di situs setelah diperiksa admin.'], '#/m/testimoni', 'Tulis testimoni'],
      PDN_HP, PDN_TEMA
    ]]
  ],
  guru: [
    ['Mulai', [
      ['log-in', 'Masuk sebagai guru', ['Buka *Member Area*, pilih tab *Guru / Admin / Superadmin*.', 'Tekan *Login dengan Google* memakai email yang didaftarkan Super Admin.', 'Ingin memakai kata sandi? Buka *Lupa sandi*, isi email yang sama, lalu buat kata sandi dari tautan di email.', 'Sesi guru berakhir setelah 12 jam atau saat tab ditutup.'], '#/a/beranda', 'Buka Beranda'],
      ['shield-user', 'Yang bisa Anda kelola', ['Hanya kelas yang ditentukan Super Admin. Materi, murid, dan nilai kelas lain tidak terlihat.', 'Menu di bawah *Tugas Admin* muncul bila Super Admin memberi izin tambahan, misalnya memeriksa pembayaran.', 'Daftar tugas Anda ada di *Akun Saya*. Perubahannya hanya bisa dilakukan Super Admin.'], '#/a/pengaturan', 'Buka Akun Saya']
    ]],
    ['Mengajar', [
      ['graduation-cap', 'Menyusun materi', ['Buka *Kelas*, pilih kelas Anda, lalu tekan *Kelola materi*.', 'Tekan *Tambah modul* dan *Tambah episode*. Video ditempel dari YouTube, Bunny Stream, atau Vimeo.', 'Tab *Kuis*: tekan *Kuis baru*, lalu tambahkan soalnya.'], '#/a/kelas', 'Buka Kelas'],
      ['calendar-check', 'Sesi live dan absensi', ['Buka kelas Anda, tab *Sesi & Absensi*, lalu buat sesi baru beserta tautan Zoom atau Meet.', 'Bagikan kode absensi saat sesi berlangsung. Kodenya juga tampil di *Beranda*.', 'Murid yang izin atau lupa absen bisa ditandai lewat tombol *Absensi*.'], '#/a/kelas', 'Buka Kelas'],
      ['pen-line', 'Menilai esai', ['Angka di menu *Kelas* menunjukkan jawaban yang menunggu.', 'Buka *Kelas*, tab *Nilai Esai*, isi nilainya, lalu simpan. Murid mendapat pemberitahuan.'], '#/a/kelas', 'Buka Kelas'],
      ['users', 'Memantau murid', ['Buka *Murid* untuk melihat progres, kehadiran, dan kapan terakhir belajar.', 'Buka namanya, lalu tekan *Kirim pengingat* bila kelasnya belum selesai.', 'Rekap yang bisa diunduh ke Excel ada di *Laporan*.'], '#/a/pengguna', 'Buka Murid']
    ]],
    ['Keamanan', [
      PDN_PIN('#/a/pengaturan', 'Akun Saya'),
      PDN_TEMA, PDN_HP
    ]]
  ],
  admin: [
    ['Persiapan', [
      ['rocket', 'Yang disiapkan sebelum situs dibagikan', ['*Pengaturan > Identitas & Beranda*: nama, logo, dan teks beranda.', '*Pengaturan > Pembayaran*: rekening dan QRIS.', '*Pengaturan > Kontak & Medsos*: WhatsApp admin, email pemberitahuan, dan tautan media sosial.', '*Pengaturan > Pendaftaran Member*: ketentuan member, foto Member Area, tautan grup, dan Client ID Google.', 'Tombol *Login dengan Google* baru berfungsi setelah Client ID diisi. Langkahnya tertulis di halaman itu.', 'Isi minimal satu produk atau kelas, lalu coba memesan sendiri dengan akun lain.'], '#/a/pengaturan', 'Buka Pengaturan'],
      ['image', 'Mengganti isi beranda', ['Buka *Halaman Situs*. Tiap tab adalah satu bagian: slide, layanan, alur kerja, portofolio, testimoni, artikel.', 'Pada slide, tekan *Ganti gambar* untuk memakai gambar Anda. Ukuran terbaik 1920 × 640 px. Hanya admin utama yang bisa.', 'Judul besar dan paragraf beranda diatur di *Pengaturan > Identitas & Beranda*.'], '#/a/konten', 'Buka Halaman Situs'],
      ['app-window', 'Popup saat aplikasi dibuka', ['Buka *Pengaturan > Popup Pembuka*, lalu pilih isinya: produk unggulan, kelas terbaru, produk pilihan, atau pengumuman sendiri.', 'Atur seberapa sering tampil, lalu tekan *Lihat contoh* sebelum menyimpan.', 'Untuk menghentikannya, pilih *Tidak ditampilkan*.'], '#/a/pengaturan?t=popup', 'Atur popup'],
      ['messages-square', 'Grup komunitas member', ['Salin tautan undangan dari info grup WhatsApp Anda.', 'Tempel di *Pengaturan > Pendaftaran Member*, bagian *Grup komunitas member*.', 'Tautannya hanya dikirim ke member yang sudah Anda setujui. Bila terlanjur menyebar, setel ulang tautannya di WhatsApp, lalu ganti di sini.'], '#/a/pengaturan?t=member', 'Atur grup'],
      ['wand-sparkles', 'Landing page portofolio', ['Buka *Studio Landing*, lalu tambahkan platform Anda beserta gambar dan alamatnya.', 'Atur teks, warna, dan urutan bagian. Hasilnya terlihat di pratinjau.', 'Tekan *Simpan*, lalu *Bagikan* untuk menyalin alamat halamannya.'], '#/a/landing', 'Buka Studio Landing']
    ]],
    ['Produk & kelas', [
      ['package', 'Menambah produk dengan 3 foto', ['Buka *Produk*, lalu tekan *Produk baru*.', 'Isi nama, harga, dan penjelasannya, lalu unggah sampai 3 foto. Foto 1 menjadi sampul.', 'Unggah berkas untuk pembeli, atau tempel tautan Google Drive bila lebih dari 10 MB.', 'Ubah statusnya menjadi *Terbit* supaya tampil di katalog. Tombol bagikan ke media sosial muncul otomatis di bawah produk.'], '#/a/produk', 'Buka Produk'],
      ['graduation-cap', 'Membuat kelas', ['Buka *Kelas*, lalu tekan *Kelas baru*. Pilih sekali bayar atau per bulan.', 'Tekan *Kelola materi*, lalu *Tambah modul* dan *Tambah episode*. Video ditempel dari YouTube, Bunny Stream, atau Vimeo.', 'Tab *Kuis*: tekan *Kuis baru*, lalu tambahkan soalnya. Tab *Sesi & Absensi*: buat jadwal sesi live.', 'Terbitkan kelasnya bila sudah siap.'], '#/a/kelas', 'Buka Kelas'],
      ['ticket-percent', 'Kupon dan potongan harga', ['Kupon untuk umum: *Produk*, tab *Kupon*, lalu *Kupon baru*.', 'Kode akses untuk membuka satu kelas atau produk secara gratis: buat kupon berjenis *Kode akses*, pilih produknya, dan isi kuotanya.', 'Potongan atau beasiswa untuk satu murid: *Tagihan*, tab *Potongan*.'], '#/a/produk', 'Buka Produk']
    ]],
    ['Harian', [
      ['shield-user', 'Tiga jenis pengguna', ['*Murid/Member*: belajar, membeli, dan melihat kelasnya sendiri.', '*Guru/Admin*: mengelola kelas yang Anda tentukan, ditambah izin tugas admin bila perlu.', '*Super Admin*: akses penuh, termasuk Pengaturan dan peran pengguna.'], '#/a/pengguna', 'Buka Pengguna'],
      ['user-plus', 'Menambah guru', ['Buka *Pengguna*, lalu tekan *Tambah guru*. Isi nama dan emailnya.', 'Centang kelas yang diajar. Satu kelas boleh diajar beberapa guru.', 'Centang *Izin tambahan* bila guru itu juga membantu tugas admin, misalnya memeriksa pembayaran.', 'Guru masuk dengan Google memakai email itu, atau membuat kata sandi sendiri lewat *Lupa sandi*.', 'Tugasnya bisa diubah kapan saja: buka namanya di *Pengguna*. Untuk menghentikan, ubah perannya menjadi *Murid/Member*.'], '#/a/pengguna', 'Buka Pengguna'],
      ['user-check', 'Menyetujui pendaftar', ['Buka *Pengguna*. Angka di menu menunjukkan yang menunggu.', 'Buka namanya, lalu tekan *Setujui jadi member* atau *Tolak* beserta alasannya.', 'Pendaftar mendapat pemberitahuan otomatis.'], '#/a/pengguna', 'Buka Pengguna'],
      ['receipt-text', 'Memeriksa pembayaran', ['Buka *Pembayaran*, lalu lihat buktinya.', 'Cocokkan jumlahnya dengan mutasi rekening Anda.', 'Tekan *Setujui*. Akses pembeli langsung aktif dan kwitansi terbit. Bila tidak cocok, tekan *Tolak* dan tulis alasannya.'], '#/a/pesanan', 'Buka Pembayaran'],
      ['wallet', 'Tagihan kelas bulanan', ['Buka *Tagihan*, tab *Terbitkan*.', 'Pilih bulannya, tekan *Lihat calon tagihan*, periksa daftarnya, lalu terbitkan.', 'Pengingat jatuh tempo dikirim otomatis.'], '#/a/tagihan', 'Buka Tagihan'],
      ['chart-column', 'Laporan', ['Buka *Laporan*, pilih jenisnya, lalu saring tanggal dan status.', 'Unduh datanya. Isinya sama dengan yang tampil di layar.'], '#/a/laporan', 'Buka Laporan'],
      ['user-cog', 'Memberi akses manual dan membantu member', ['Buka *Pengguna*, lalu pilih namanya.', '*Beri akses manual*: untuk kelas atau produk yang dibayar di luar situs.', 'Member lupa PIN dan emailnya tidak bisa dibuka? Tekan *Hapus PIN* di halaman yang sama setelah Anda memastikan orangnya.'], '#/a/pengguna', 'Buka Pengguna']
    ]],
    ['Komunikasi', [
      ['headset', 'Mengisi pengetahuan CS', ['Buka *CS AI*, tab *Pengetahuan*, lalu tambahkan jawaban untuk pertanyaan yang sering masuk.', 'Tab *Percakapan* menampilkan pertanyaan yang belum terjawab. Tekan *Jadikan pengetahuan* untuk melengkapinya.', 'Kunci AI diisi di *Pengaturan > Penyedia AI*. Tanpa kunci, CS tetap menjawab dari isi aplikasi.'], '#/a/cs', 'Buka CS AI'],
      ['megaphone', 'WhatsApp dan email otomatis', ['Isi token Fonnte di *Pengaturan > WhatsApp*.', 'Tulisan setiap pemberitahuan diatur di *Kontak & Notifikasi*, tab *Pemberitahuan Otomatis*.', 'Pesan ke banyak kontak: tab *Kirim Massal*.'], '#/a/crm', 'Buka Kontak & Notifikasi'],
      ['message-square-quote', 'Memeriksa testimoni member', ['Buka *Studio Landing*, bagian testimoni.', 'Tekan *Tampilkan* atau *Jangan tampilkan*.'], '#/a/landing', 'Buka Studio Landing'],
      ['book-open', 'Menulis panduan sendiri', ['Di halaman ini, buka tab *Tulisan Anda*, lalu tekan *Tambah*.', 'Tulis satu langkah per baris, lalu pilih siapa yang melihatnya: semua orang, member, atau admin.'], '#/a/panduan?t=tulisan', 'Buka Tulisan Anda']
    ]],
    ['Keamanan', [
      PDN_PIN('#/a/pengaturan?t=akun', 'Pengaturan > Akun Saya'),
      ['lock', 'Bila PIN aktif di akun admin', ['Mengubah rekening, kunci API, atau peran pengguna, dan menghapus data, meminta PIN lagi bila PIN terakhir sudah lebih dari 10 menit.', 'Lupa PIN dan email tidak bisa dibuka? Jalankan fungsi *hapusPinAdmin* dari editor Apps Script.'], '#/a/pengaturan?t=akun', 'Buka Akun Saya'],
      ['database', 'Data berubah langsung di Google Sheets', ['Perubahan yang diketik di Google Sheets tidak langsung terlihat di aplikasi.', 'Buka *Pengaturan > Data*, lalu tekan *Segarkan sekarang*.'], '#/a/pengaturan?t=data', 'Buka Data'],
      PDN_TEMA
    ]]
  ]
};
const tebal = t => mentah(esc(t).replace(/\*([^*\n]+)\*/g, '<b>$1</b>'));
const ItemPdn = ([ik, j, L, u, l]) => H`<details class="lipat pdn" data-cari="${(j + ' ' + L.join(' ')).toLowerCase()}"><summary><span><i class="bulat s">${ikon(ik, 's')}</i>${j}</span></summary><div>${L.length > 1 ? H`<ol class="stp">${L.map(x => H`<li><span>${tebal(x)}</span></li>`)}</ol>` : H`<p>${tebal(L[0])}</p>`}${u ? H`<a class="tbl g k" href="${u}" ${/^https?:/.test(u) ? mentah('target="_blank" rel="noopener"') : ''}>${l} ${ikon('arrow-right', 's')}</a>` : ''}</div></details>`;
const milikSitus = d => (d || []).map(x => ['book-open', x.judul, String(x.isi || '').split('\n').map(y => y.replace(/^\s*(\d+[.)]|[-•])\s*/, '').trim()).filter(Boolean), x.url, 'Buka tautan']).filter(x => x[2].length);
const DaftarPdn = (grup, tulisan) => { const t = milikSitus(tulisan); return H`<div class="tumpuk lega"><label class="cari" style="max-width:520px">${ikon('search', 's')}<input class="masuk" type="search" data-ketik="cariPanduan" placeholder="Cari, misalnya: bayar, kuis, PIN" aria-label="Cari panduan" autocomplete="off"></label><div class="pdn-kisi">${(t.length ? [['Dari ' + (situs().NAMA_SITUS || NAMA), t]] : []).concat(grup).map(g => H`<section class="pdn-grp"><h2>${g[0]}</h2>${g[1].map(ItemPdn)}</section>`)}</div><div class="pdn-kosong" hidden>${Kosong('search', 'Tidak ditemukan', 'Coba kata lain, atau tanyakan langsung lewat Tanya CS.')}</div></div>`; };
AKSI.cariPanduan = i => {
  const q = i.value.trim().toLowerCase().split(/\s+/).filter(Boolean), semua = $$('.pdn'), cocok = semua.filter(e => q.every(k => e.dataset.cari.includes(k)));
  semua.forEach(e => { e.hidden = !cocok.includes(e); e.open = q.length > 0 && cocok.length === 1 && !e.hidden; }); $$('.pdn-grp').forEach(g => { g.hidden = !$('.pdn:not([hidden])', g); }); $('.pdn-kosong').hidden = cocok.length > 0;
};
/* tulisan admin menyusul tanpa menahan halaman; backend lama yang belum mengenalnya diabaikan */
const susulPdn = a => async c => { const lama = JSON.stringify(Data.intip(a, {}) || []); try { const d = await Data.ambil(a, {}); if (Router.kini === c && JSON.stringify(d) !== lama && !$('.pdn[open]') && !($('[data-ketik=cariPanduan]') || {}).value) Router.gambarUlang(); } catch (e) { } };
Hal.panduan = { judul: 'Panduan', gambar: () => H`${Kepala('Panduan', 'Cara mendaftar, membeli, dan memakai situs ini, langkah demi langkah.')}<div class="wadah"><div class="seksi">${DaftarPdn(PANDUAN.umum, Data.intip('publik.panduan', {}))}</div></div>`, siap: susulPdn('publik.panduan') };
Hal['m/panduan'] = { judul: 'Panduan', gambar: () => H`${Judul('Panduan', 'Cara belajar, membayar, dan mengatur akun Anda.')}${DaftarPdn(PANDUAN.member, Data.intip('murid.panduan', {}))}`, siap: susulPdn('murid.panduan') };
Hal['a/panduan'] = {
  judul: 'Panduan', muat: () => serverLama(1, 5) || sayaGuru() ? [] : [DT('Panduan')], siap: c => { if (sayaGuru()) susulPdn('murid.panduan')(c); },
  gambar(c, d) {
    if (sayaGuru()) return H`${Judul('Panduan', 'Cara mengelola kelas dan murid Anda.')}${DaftarPdn(PANDUAN.guru, Data.intip('murid.panduan', {}))}`;
    if (c.q.t && !c.st.tab) c.st.tab = c.q.t; const t = c.st.tab || 'admin', D = d || [], untuk = { member: ['Semua', 'Member'], umum: ['Semua'], admin: ['Admin'], guru: ['Semua', 'Guru'] }[t];
    return H`${Judul('Panduan', 'Cara mengelola aplikasi, dan panduan yang dilihat member serta pengunjung.', H`<a class="tbl g" href="#/panduan">${ikon('globe', 's')} Lihat di situs</a>`)}<div class="tumpuk lega">${Tab([['admin', 'Untuk Admin', 'layout-dashboard'], ['guru', 'Dilihat Guru', 'users'], ['member', 'Dilihat Member', 'graduation-cap'], ['umum', 'Dilihat Pengunjung', 'globe'], ['tulisan', 'Tulisan Anda' + (D.length ? ' (' + D.length + ')' : ''), 'pencil']], t)}
    ${t !== 'tulisan' ? DaftarPdn(PANDUAN[t], D.filter(x => x.aktif && untuk.includes(x.untuk || 'Semua'))) : serverLama(1, 5) ? Catatan('Menulis panduan sendiri aktif setelah backend diperbarui ke versi 1.5.0.', 'awas') : H`<section class="kartu"><div class="kpl"><div class="baris antara"><h3>Tulisan Anda</h3><button class="tbl" data-klik="tambahData" data-t="Panduan">${ikon('plus', 's')} Tambah</button></div><p class="k2 kecil">Tampil paling atas di halaman Panduan, sebelum panduan bawaan.</p></div>${D.length ? H`<ul class="pohon">${D.map((x, n) => H`<li class="brs"><button class="isi1 jd" data-klik="ubahData" data-t="Panduan" data-id="${x.id}"><span class="${x.aktif ? '' : 'k2'}">${x.judul}</span><small class="k2 potong">${(x.aktif ? '' : 'Disembunyikan. ') + ({ Member: 'Untuk member', Guru: 'Untuk guru', Admin: 'Untuk admin' }[x.untuk] || 'Untuk semua orang')}</small></button><button class="tik k" data-klik="panduanPindah" data-id="${x.id}" data-v="-1" ${n ? '' : mentah('disabled')} aria-label="Naikkan ${x.judul}">${ikon('arrow-up', 's')}</button><button class="tik k" data-klik="panduanPindah" data-id="${x.id}" data-v="1" ${n < D.length - 1 ? '' : mentah('disabled')} aria-label="Turunkan ${x.judul}">${ikon('arrow-down', 's')}</button>${TombolBaris('Panduan', x, x.judul)}</li>`)}</ul>` : Kosong('book-open', 'Belum ada tulisan', 'Tambahkan hal yang khusus di tempat Anda, misalnya cara konfirmasi atau aturan kelas.', H`<button class="tbl" data-klik="tambahData" data-t="Panduan">${ikon('plus', 's')} Tambah panduan</button>`)}</section>`}</div>`;
  },
  aksi: { panduanPindah: (b, c) => { const d = c.data[0]; if (!pindah(d, b.dataset.id, +b.dataset.v)) return; d.forEach((x, i) => { x.urutan = i + 1; }); Router.lukis(c, { diam: true, tetap: true }); kirimUrut('Panduan', () => d.map(x => ({ id: x.id, urutan: x.urutan }))); } }
};
