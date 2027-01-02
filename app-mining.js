
const lessons=[
 ['Pembuka','Induksi area spesifik','Processing','Plant','Ikuti perjalanan bijih dari crusher hingga kolom adsorpsi. Pilih titik bernomor pada ilustrasi untuk mengenal setiap area.',[
 [-229,-85,'OPP','Peremukan bijih','Di Ore Preparation Plant, crusher memecah bijih. Conveyor membawa pecahan bijih ke tahap berikutnya.'],
 [-75,-184,'HLO','Penumpukan dan irigasi','Di Heap Leach Operation, truk mengangkut bijih ke pad. Larutan irigasi meresap melalui bijih yang sudah ditumpuk.'],
 [167,-68,'ADR','Pengambilan logam','Larutan yang membawa emas dan perak menuju area Adsorption, Desorption, Recovery. Di sini karbon aktif menangkap logam dari larutan.']]],
 ['OPP','Ore Preparation Plant','Crusher &','Conveyor','Perhatikan rahang yang bergerak dan pecahan bijih yang jatuh ke atas conveyor. Di mana batas aman bagi pengunjung?',[
 [-43,-102,'Crusher','Rahang bergerak','Jarak kedua rahang menyempit saat bijih diremukkan. Pengunjung tidak boleh menyentuh peralatan atau masuk ke ruang kontrol motor (MCC) primary crusher.'],
 [74,100,'Conveyor','Titik jepit','Belt dan roller bergerak bersamaan. Gunakan jalur pejalan kaki yang ditandai. Pegang handrail dan simpan ponsel saat berjalan di walkway atau tangga.'],
 [236,40,'Pullwire','Penghenti darurat','Tali pullwire di sisi conveyor berfungsi menghentikan motor conveyor saat darurat. Kenali posisinya bersama pendamping. Jangan menguji perangkat saat berkunjung.']]],
 ['HLO','Heap Leach Operation','Heap','Leach','Amati bak truk saat terangkat. Di bagian bawah ilustrasi, tetesan menunjukkan irigasi pada bagian pad yang telah disiapkan.',[
 [44,-94,'Dumping','Lintasan alat berat','Dump truck membutuhkan ruang untuk bermanuver. Tamu wajib memiliki izin dan didampingi personel berwenang. Tetap di jalur yang ditentukan pendamping.'],
 [-140,42,'Lereng','Material tidak stabil','Tumpukan bijih dapat longsor. Patuhi zona terlarang, rambu dan batas yang ditetapkan tim geoteknik. Hentikan pekerjaan jika kondisinya tidak aman.'],
 [113,169,'Irigasi','Larutan proses','Larutan yang membawa emas dan perak terkumpul di kolam PLS. Area ini memiliki risiko paparan sianida dan gas HCN. Jangan mendekati kolam tanpa izin. Dilarang makan, minum dan merokok di area operasi.']]],
 ['ADR','Adsorption, Desorption, Recovery','Kolom','Adsorpsi','Ikuti panah biru dari kiri ke kanan. Ilustrasi ini menyederhanakan aliran larutan melalui kolom karbon aktif.',[
 [-267,-44,'PLS','Larutan masuk','PLS adalah singkatan dari Pregnant Leach Solution. Larutan ini membawa emas dan perak terlarut dari area heap leach ke rangkaian kolom.'],
 [0,-88,'Karbon','Penangkapan logam','Di dalam kolom, emas dan perak menempel pada permukaan karbon aktif. Pada tahap desorpsi, logam dilepaskan dari karbon untuk diproses lebih lanjut.'],
 [206,81,'Akses','Area terbatas','Induksi wajib diikuti sebelum masuk ADR. Minta izin kepada operator control room atau pengawas ADR dan ikuti pemeriksaan Security. Kendaraan juga memerlukan izin masuk.']]],
 ['Safety','Perlindungan diri dan keadaan darurat','APD &','Bahaya','Seorang pekerja berhenti sebelum melintas di bawah pipa yang bocor. Temukan APD pekerja, sumber bahaya, dan fasilitas darurat.',[
 [-50,-57,'APD','Periksa kelengkapan','APD minimum meliputi helm, kacamata keselamatan, baju lengan panjang dengan lengan diturunkan, celana panjang dan sepatu keselamatan. Sesuaikan APD tambahan dengan tugas dan SOP.'],
 [136,-120,'Pipa','Kebocoran reagen','Tetesan di bawah sambungan menunjukkan potensi paparan bahan kimia. Hindari area bocor, beri tahu pengawas dan ikuti prosedur tanggap darurat site.'],
 [-248,-111,'Lampu hijau','Fasilitas darurat','Lampu hijau menandai lokasi safety shower dan eyewash. Kenali letaknya sebelum mulai bekerja. Bila terjadi cedera, hentikan pekerjaan dan laporkan kepada pengawas serta tim P3K.']]]
];
const quiz=[
 ['Dari area mana bijih yang sudah diremukkan diangkut menuju heap leach?',['OPP','ADR','Kolam PLS'],0,'OPP menyiapkan bijih sebelum pengangkutan ke pad.'],
 ['Anda perlu membaca pesan saat berjalan di walkway OPP. Apa pilihan yang tepat?',['Terus berjalan sambil melihat layar','Berhenti di tempat aman sebelum membaca','Bersandar pada conveyor'],1,'Simpan ponsel selama berjalan di walkway atau tangga.'],
 ['Anda sudah memiliki izin masuk HLO. Pendamping belum datang. Apa yang Anda lakukan?',['Masuk melalui jalan truk','Mengikuti truk dari belakang','Menunggu pendamping berwenang'],2,'Pengunjung memerlukan izin dan pendamping di area heap leach.'],
 ['Sudah mengikuti induksi ADR, apakah Anda bisa langsung masuk?',['Bisa, selama memakai helm','Tetap perlu izin dan pemeriksaan akses','Bisa, jika mengikuti kendaraan lain'],1,'Induksi dan izin masuk merupakan dua persyaratan yang berbeda.'],
 ['Di dekat pipa reagen, apa arti lampu hijau pada ilustrasi?',['Lokasi safety shower dan eyewash','Jalur bebas bahaya','Pompa sedang aktif'],0,'Lampu hijau menunjukkan fasilitas darurat. Lampu itu tidak menyatakan area bebas bahaya.']
];

const stages=['Ikhtisar','Mining','OPP / Crusher','Heap Leach','ADR','Gold Room'],names=['Alur mining','Proses mining','OPP / Crusher','Heap Leach Operation','Adsorpsi & desorpsi','Gold Room'];
// chapter, duration, lower third, camera track, point of interest and optional detail
const originals=[
[2,8,'Penumpukan bijih','Truk menumpuk bijih di atas pad. Jauhi tepi lereng dan lintasan alat berat saat pembongkaran.',
[14,19,11],[32,8.1,-9],[19,14.7,4],[30,9.6,-9],42,'Area dumping',[27,10.2,-9],'Penumpukan membentuk lapisan bijih di atas pad berlapis geomembran. Penempatan dan irigasi ditampilkan pada bagian pad yang berbeda.'],
[2,9,'Pelindian di heap leach','Larutan meresap melalui tumpukan bijih dan melarutkan emas serta perak.',
[39,12.28,6.7],[48,8.3,-4.9],[45,9.62,16],[49,5.02,1],43,'Irigasi',[48,8.94,-2],'Wobbler menyebarkan larutan pelindi di permukaan bijih. Pada penampang ini, titik biru menunjukkan aliran menuju lapisan drainase di atas geomembran.'],
[2,8,'Larutan terkumpul','Larutan kaya emas dan perak mengalir ke kolam PLS, lalu dipompa menuju ADR.',
[37,13.32,35],[51,1.4,17],[51,11.6,32],[62,2.3,14],45,'Kolam PLS',[54,1.06,14.4],'PLS adalah pregnant leach solution. Jalur utama menuju kolom adsorpsi ditandai warna biru. Kolam ILS menampung larutan kadar menengah untuk irigasi kembali.'],
[3,8,'Adsorpsi pada karbon','Di dalam kolom, emas dan perak terlarut menempel pada permukaan karbon aktif.',
[68,10.7,26],[81,3.4,13],[73,6.6,22],[78.1,3.56,13],42,'Karbon aktif',[77,3.72,14.61],'Penampang kolom memperlihatkan karbon aktif. Titik emas menggambarkan logam yang tertangkap. Karbon bermuatan diteruskan ke pencucian dan elusi.'],
[3,8,'Pelepasan logam','Setelah pencucian, proses elusi melepaskan emas dan perak dari karbon ke larutan pekat.',
[93,11,29],[103.2,5.2,12],[101,10.2,26],[107,5.8,12],45,'Kolom elusi',[107,8.95,13.55],'Larutan hasil elusi, atau eluate, diteruskan ke electrowinning. Karbon dapat diproses melalui regenerasi untuk digunakan kembali.'],
[4,8,'Electrowinning','Arus searah mengendapkan emas dan perak dari larutan pada katode.',
[116.6,6.2,20],[120,2.34,14],[121.5,5.42,18.7],[123.4,2.28,14],44,'Sel elektrolisis',[121,2.71,14.76],'Titik cahaya menunjukkan arah arus konvensional. Logam yang terkumpul pada katode dicuci. Hasilnya disaring dan dikeringkan sebelum masuk ke tahap peleburan.'],
[4,8,'Pencetakan doré','Logam cair mengisi cetakan dan mulai memadat saat suhunya turun.',
[126.8,6.61,22.8],[131,3.35,16.21],[129.6,4.65,22],[131,3.15,16.82],42,'Cetakan',[131,2.48,17.38],'Pada peleburan, logam dipisahkan dari terak. Cairan logam mengisi cetakan dan memadat saat mendingin.'],
[4,7,'Batangan doré','Emas dan perak kini menyatu dalam batangan doré, siap untuk pemurnian lebih lanjut.',
[134.3,5.58,22.2],[137,2.65,17],[138.5,5.87,22.1],[137,2.66,17],42,'Doré',[137,3.04,17],'Doré masih mengandung campuran emas, perak, dan unsur lain. Inilah produk akhir dari rangkaian pengolahan yang ditampilkan dalam tur.']
];
const cuts=[],shots={};
function cut(id,zone,short,row){
 row[0]=zone;row.id=id;row.short=short;row.index=cuts.length;shots[id]=row;cuts.push(row)
}
// Induction reference · PGP Safety Induction Specific area, PDF page numbers.
const guideTitles=['Safety Briefing Induksi Online','Visi, Misi dan GREATNESS','12 Golden Rules Pani Gold Mine','Emergency Assembly Point','Contact Person dan Channel Radio','Traffic Management Plan'];
const siteRules=[
 ['Kendaraan dan alat bergerak','Operasikan kendaraan hanya saat fit dan memiliki KIMPER. Pastikan rem, kemudi dan sabuk pengaman berfungsi baik. Patuhi aturan berkendara.'],
 ['Isolasi energi','Jangan memperbaiki atau merawat peralatan yang belum diisolasi. Jangan melepas gembok atau danger tag milik orang lain.'],
 ['Ruang terbatas','Jangan bekerja di ruang terbatas tanpa izin, kompetensi, pelatihan dan pengendalian yang memadai.'],
 ['Bekerja di ketinggian','Jangan bekerja pada ketinggian lebih dari 1,8 m tanpa izin, kompetensi dan perlindungan atau pencegahan jatuh yang diperlukan.'],
 ['Pengangkatan dan beban tergantung','Pengangkatan memerlukan izin, kompetensi dan peralatan yang sesuai. Jangan berada di bawah beban tergantung.'],
 ['Izin dan kompetensi','Jangan melakukan pekerjaan berisiko tinggi tanpa izin dan kompetensi.'],
 ['Kegiatan peledakan','Jangan memasuki area peledakan tanpa izin. Jangan membawa api atau ponsel ke dalam gudang bahan peledak.'],
 ['Material berbahaya','Jangan gunakan material atau bahan kimia tanpa lembar data keselamatan (SDS) dan APD yang diperlukan. Jangan gunakan kembali wadah untuk bahan kimia lain.'],
 ['Penebangan dan pemotongan pohon','Jangan melakukan penebangan tanpa izin, KIMPAK dan APD yang diperlukan.'],
 ['Bekerja di dekat atau di bawah lereng','Pahami bahaya geoteknik sebelum bekerja di dekat atau di bawah lereng.'],
 ['Keselamatan listrik','Hanya personel kompeten yang boleh memasang, menggunakan atau memodifikasi peralatan listrik. Jangan bekerja di dekat aliran listrik tanpa izin dan isolasi.'],
 ['Bekerja di dekat atau di atas air','Jangan bekerja di dekat atau di atas air dalam jarak 2 m dari tepi tanpa izin dan perlindungan yang sesuai.']
];
const siteValues=[
 ['Growth','Pertumbuhan','Mengembangkan bisnis dan meningkatkan nilai bagi pemangku kepentingan.'],
 ['Respect','Rasa hormat','Menghargai karyawan, masyarakat dan lingkungan.'],
 ['Accountability','Akuntabilitas','Bertanggung jawab atas tindakan dan kinerja operasional.'],
 ['Excellence','Keunggulan','Mengupayakan keunggulan operasional dalam keselamatan dan produksi.'],
 ['Safety','Keselamatan','Mengutamakan keselamatan dan membangun budaya K3.'],
 ['Sustainability','Keberlanjutan','Menjalankan tanggung jawab sosial dan menjaga kelestarian lingkungan.']
];
const siteMission=[
 'Mengelola dan mengembangkan sumber daya mineral Indonesia secara efisien, aman, berkelanjutan dan bertanggung jawab.',
 'Menerapkan keberlanjutan di seluruh kegiatan usaha, dengan komitmen terhadap keselamatan kerja, kepedulian terhadap lingkungan, dan kontribusi sosial bagi masyarakat.',
 'Menjalankan praktik pertambangan berkelanjutan serta menciptakan nilai tambah melalui eksplorasi lanjutan, pengembangan potensi aset, dan strategi bisnis yang adaptif dan berkelanjutan.',
 'Menjunjung tinggi tata kelola perusahaan yang transparan, berintegritas, dan akuntabel.'
];
const siteDirectory={
 OPP:[
  [['Ariston Hanason','08123771037'],['Alvi Imamul Adli',null]],
  [['Rianto Nainggolan','082214198336'],['Helmi Fadel Saputra','085397336913'],['Alfonsius Sitepu','081269468382'],['Voctorius Joni','082152319463'],['Rudolf Sitohang','082145600037'],['Irwan Yasin','082154445960']]
 ],
 HLO:[
  [['M. Adhitya Putra','081382935045']],
  [['Marianus S','081350163267'],['Eric','081353714191'],['Kornelis L','082321295483']]
 ],
 ADR:[
  [['Juanda','081143700169'],['Kemi Kharisma','08571566740']],
  [['Suhaldin','085233956235'],['Husni','081143701219'],['Dedi Junaedi','081243739820'],['Nofri Bumulo','0821524602879'],['Syam Kusnadi','081219742685']]
 ]
};
const briefItems=[
 ['Tempat aman dan tenang','Pilih ruangan yang sejuk, kering, dan terlindung dari hujan serta panas matahari. Jauhi jalur kendaraan, alat berat, dan mesin yang beroperasi.'],
 ['Siap mengikuti sesi','Berhenti di tempat aman. Jangan mengikuti induksi sambil berjalan, mengemudi, atau mengoperasikan alat. Senyapkan notifikasi yang mengganggu.'],
 ['Posisi tubuh dan layar','Duduk dengan punggung tersangga dan leher rileks. Letakkan layar di depan Anda. Atur pencahayaan agar tidak silau. Perbesar teks jika sulit dibaca.']
];
const deviceGuide=[['laptop','Laptop','Minimal','50 cm'],['mobile','Ponsel','Sekitar','40–50 cm']];
cut('welcome',0,'Pembuka',[0,9,'Induksi Proses Mining','Selamat datang! Bersama FAQIH dan MIMMA, kenali alur tambang terbuka dari eksplorasi hingga hauling bijih ke OPP/crusher.',
 [-133,103,133],[-48,0,-8],[-95,108,121],[-33,0,-5],49,'Pembuka',[-42,0,-6],'FAQIH memandu alur proses mining. MIMMA mendampingi Anda dalam induksi keselamatan dan latihan.']);
const introReel=[
 ['briefing',0,15,'Induksi online','Safety Briefing Online','Pilih tempat tenang yang terlindung dari hujan dan panas. Hentikan sesi jika kondisi sekitar tidak aman.',
 [-95,108,121],[-33,0,-5],[-66,82,111],[-25,3,-7],
 [['shelter','Tempat kering dan sejuk'],['shield','Jauh dari kendaraan dan alat berat'],...deviceGuide.map(([icon,name,amount,d])=>[icon,name+' · '+amount.toLowerCase()+' '+d]),['eye','Jeda mata · 20–20–20']],'Cek kesiapan saya'],
 ['purpose',1,11,'Nilai','Visi, Misi dan GREATNESS','Pani berupaya menjadi perusahaan berkelas dunia yang berintegritas, tumbuh berkelanjutan dan menciptakan nilai jangka panjang.',
 [-111,138,107],[-147,-1,-38],[-147,108,90],[-184,-1,-35],
 siteValues.map(v=>[v[0][0],v[0]+' · '+v[1]]),'Visi dan empat misi'],
 ['rulesA',2,10,'Aturan 1–4','12 Golden Rules','Pastikan kondisi fit, kewenangan dan pengendalian bahaya sesuai dengan pekerjaan.',
 [-183,31,52],[-205,-17,0],[-171,24,30],[-198,-15,-4],null,'Baca aturan 01–04'],
 ['rulesB',2,10,'Aturan 5–8','12 Golden Rules','Jangan berdiri di bawah beban tergantung. Pekerjaan berisiko tinggi memerlukan izin dan kompetensi.',
 [-44,26,35],[-32,7,4],[-35,19,31],[-24,7,5],null,'Baca aturan 05–08'],
 ['rulesC',2,10,'Aturan 9–12','12 Golden Rules','Kenali bahaya lereng, listrik dan air. Periksa izin serta perlindungan yang diperlukan.',
 [18,40,46],[49,3,7],[27,29,42],[55,4,10],null,'Baca aturan 09–12'],
 ['assembly',3,12,'Titik kumpul','Titik kumpul darurat','Kenali rambu titik kumpul di area Anda. Buka foto atau denah untuk melihat lokasi yang ditunjukkan dalam materi induksi.',
 [85,95,104],[9,2,-7],[37,83,116],[3,2,-6],
 [['MIA','Di depan pintu masuk kantor'],['OPP','Di samping kantor OPP'],['HLO','Bay 2 · dekat eyewash'],['ADR','Titik 27, 28 dan 29']],'Foto dan denah'],
 ['radio',4,11,'Radio','Kontak dan radio','Bedakan kanal darurat, kontak operasi dan izin masuk. Konfirmasikan kanal yang berlaku kepada pengawas area.',
 [90,42,62],[93,2,0],[101,31,49],[93,2,4],
 [['radio','ERT · CH 01 Emergency'],['phone','0811-4320-2525'],['OPP','Kontak CH 16 · izin CH 17'],['HLO','Kontak CH 16'],['ADR','CH 18 · cek nama kanal']],'Direktori pengawas'],
 ['traffic',5,11,'Lalu lintas','Traffic Management Plan','Kenali jalur pejalan kaki, lintasan alat berat dan batas kecepatan per zona. Ikuti rambu yang berlaku di lokasi.',
 [6,50,73],[-9,0,7],[-21,31,55],[-18,2,7],
 [['OPP','Zona 15 dan 20 km/jam'],['HLO','Jalan angkut 30 km/jam'],['HLO','Masuk dan keluar 10 km/jam'],['ADR','Kendaraan berizin']],'Peta dan akses area']
];
for(let [id,topic,seconds,short,title,desc,a,b,c,d,rows,cta] of introReel){
 const offset=topic===2?['rulesA','rulesB','rulesC'].indexOf(id)*4:0;
 if(!rows)rows=siteRules.slice(offset,offset+4).map(([txt],j)=>[String(j+offset+1).padStart(2,'0'),txt]);
 let row=[0,seconds,title,desc,a,b,c,d,49,cta,b,desc];
 row.guide={topic,rows,cta,offset};cut(id,0,short,row)
}

cut('map',0,'Ikhtisar',[0,11,'Dari eksplorasi ke crusher','Ikuti alur mining: eksplorasi, land clearing, OB removal, drilling & blasting, getting, lalu hauling ke OPP/crusher.',
 [-88,218,174],[-60,-5,0],[-51,206,162],[-59,-5,0],50,'Mining Pit',[-208,-21,0],
 'Bijih ditambang dari pit terbuka lalu diangkut truk ke ROM di OPP untuk masuk crusher. Peta ini menyederhanakan jarak dan bentuk area. Selalu ikuti izin masuk area, rambu, dan arahan pengawas.' ]);
cut('pit',1,'Eksplorasi',[1,8,'Eksplorasi','Geolog memetakan dan mengebor untuk mengetahui letak, kadar, dan batas bijih sebelum ditambang.',
 [-20,202,-123],[-202,0,-61],[-38,181,-148],[-199,-2,-60],51,'ROM pad',[-87,8,0],
 'Data bor dan pemetaan menjadi dasar desain pit, jenjang, dan urutan penambangan. Di lapangan: gunakan APD, patuhi batas area kerja, waspadai alat bor dan kendaraan, serta laporkan kondisi lereng atau jalan yang tidak aman.' ]);
cut('baganite',1,'Land Clearing',[1,7,'Land Clearing','Vegetasi dan lapisan tanah pucuk dibersihkan dari area yang akan ditambang sesuai izin dan batas yang disetujui.',
 [-187,84,-71],[-243,-6,-134],[-171,45,-107],[-202,-3,-156],48,'Baganite',[-223,-3,-136],
 'Tanah pucuk disimpan terpisah untuk reklamasi. Penebangan hanya oleh personel berizin dan berkompeten dengan APD lengkap; jaga jarak dari alat berat, waspadai pohon tumbang, debu, dan satwa liar.' ]);
cut('ridge',1,'OB Removal',[1,8,'OB Removal','Overburden, batuan penutup di atas bijih, dikupas dan diangkut ke area timbunan agar bijih terbuka.',
 [-156,81,84],[-209,-12,0],[-179,42,50],[-211,-18,-1],47,'Pani Ridge',[-210,-20.5,-9],
 'Pengupasan mengikuti desain jenjang dan arahan geoteknik. Waspadai lereng dan batuan lepas, jaga jarak aman dari excavator dan truk, gunakan radio, dan kendalikan debu di jalan angkut.' ]);
cut('blast',1,'Blasting',[1,10,'Drilling & Blasting','Lubang bor diisi bahan peledak oleh juru ledak berkompeten, lalu batuan diledakkan agar mudah digali.',
 [-170,60,70],[-209,-12,0],[-185,35,45],[-211,-18,-1],47,'Area peledakan',[-210,-20.5,-9],
 'Saat peledakan, seluruh personel wajib keluar dari exclusion zone dan menunggu aba-aba aman. Dilarang masuk area peledakan tanpa izin, membawa api atau ponsel ke gudang bahan peledak, dan mendekati lubang misfire — laporkan ke pengawas.']);
cut('load',1,'Getting',[1,10,'Getting — penggalian bijih','Excavator menggali bijih yang sudah dilonggarkan dan memuatnya ke bak truk angkut.',
 [-195,-13.5,13],[-207,-21,-2.2],[-199,-17.2,16],[-205,-20.49,-.62],44,'Bucket',[-209,-19.4,0],
 'Operator dan pengemudi berkomunikasi lewat radio dan klakson. Pejalan kaki dilarang berada di blindspot dan radius putar excavator; jangan mendekat tanpa kontak mata dan izin operator.' ]);
cut('road',1,'Hauling',[1,9,'Hauling ke OPP/Crusher','Truk bermuatan bijih keluar pit melalui jalan angkut menuju ROM di OPP/crusher.',
 [-221,7,-20],[-221,-3,-35],[-182,10,-20],[-189,2,-39],42,'Truk angkut',[-200,0,-45],
 'Patuhi batas kecepatan, jaga jarak, gunakan sabuk pengaman, dan waspadai blindspot, debu, serta kondisi jalan dan tanggul pengaman. ROM adalah run of mine, area penerimaan bijih dari pit.' ]);
cut('opp',2,'OPP/Crusher',[2,10,'Tiba di OPP/Crusher','Di OPP, bijih dari pit diterima di ROM lalu masuk rangkaian crusher untuk diremukkan.',
 [-30,69,34],[-29,5,5],[-27,65,27],[-29,5,5],48,'Alur OPP',[-28,5,4],
 'Ikuti rambu dan arahan petugas area, gunakan APD, dan jangan berada di jalur truk atau di bawah conveyor. Alur berikutnya di dalam OPP adalah proses pengolahan tersendiri.' ]);
cut('rom',2,'ROM & Penutup',[2,9,'Penumpahan di ROM — penutup','Truk menumpahkan bijih ke ROM bin. Selesai alur mining: dari eksplorasi sampai bijih tiba di crusher.',
 [-48,21,20],[-62,10,0],[-54,16,15],[-60,10,0],43,'ROM bin',[-59,10.65,0],
 'Ingat selalu: APD lengkap, izin dan kompetensi, exclusion zone saat blasting, komunikasi radio, waspada blindspot dan debu, serta patuhi arahan geoteknik di lereng. Jika ragu atau melihat kondisi tidak aman, berhenti dan laporkan ke pengawas.']);
cut('apron',2,'Feeder',[2,6,'Apron feeder','Pelat baja yang bergerak membawa bijih dari dasar ROM bin ke vibrating grizzly.',
 [-56,9.4,8.6],[-58,7,0],[-54.2,8.3,6.3],[-56.4,6.96,0],43,'Apron feeder',[-56.85,7.06,1],
 'Rangkaian pelat baja menopang bongkahan dari ROM bin. Laju gerak pelat mengatur banyaknya bijih yang masuk ke pemisah awal.']);
cut('grizzly',2,'Grizzly',[2,7,'Vibrating grizzly','Butiran kecil jatuh di antara batang yang bergetar. Bongkahan besar bergerak ke jaw crusher.',
 [-50.5,11.4,5.9],[-53.86,6.1,0],[-52,8,6.4],[-53.52,5.7,0],46,'Grizzly',[-53.47,6.27,.62],
 'Grizzly memisahkan umpan sebelum peremukan primer. Material kecil melewati celah batang dan langsung turun ke CV001. Bongkahan yang tertahan masuk ke rahang crusher.']);
cut('jaw',2,'Primer',[2,7,'Peremukan primer','Rahang jaw crusher memecah bongkahan dari sekitar 80 cm menjadi 16 cm.',
 [-49.6,5.8,7.56],[-50.94,4.24,0],[-51.68,4.37,6.3],[-50.9,4.12,0],44,'Jaw crusher',[-50.17,4.45,.96],
 'Primary crushing menggunakan satu rahang bergerak dan satu rahang tetap. Pecahan keluar dari bagian bawah rahang dan bergabung dengan butiran kecil dari grizzly di CV001.']);
cut('cv1',2,'CV001',[2,6,'Menuju ayakan primer','CV001 membawa pecahan dari jaw crusher bersama butiran yang lolos dari grizzly.',
 [-48,10,10],[-46,5.2,0],[-39.7,14,8],[-38.9,9.45,0],46,'CV001',[-43,6.2,0],
 'CV001 menghubungkan area peremukan primer dengan primary screen. Di sinilah dua aliran material dari grizzly dan jaw crusher bergabung.']);

cut('wire',2,'Pullwire',[2,9,'Penghenti darurat','Di kedua sisi conveyor ada tali pullwire. Saat darurat, tarik tali atau tekan tombol merah di dekat motor dari posisi aman.',
 [-41,10.56,5.8],[-41.7,7.52,1.1],[-38.13,12.92,4.69],[-37.03,10.66,1.2],39,'Pullwire & E-stop',[-37.03,10.66,1.2],
 'Belt yang berhenti masih bisa menyimpan energi. Jauhi titik jepit dan laporkan kepada operator.']);
cut('primary',2,'Ayakan I',[2,7,'Ayakan primer','Ayakan 100 dan 50 mm memisahkan bijih. Fraksi kasar masuk ke cone crusher.',
 [-32,15.4,9.4],[-35,8.54,0],[-36,11.6,8.6],[-34.4,8,0],45,'Primary screen',[-35.3,8.7,.9],
 'Primary screen memiliki bukaan 100 dan 50 mm. Bijih yang lolos dari dek bawah turun ke CV002. Belt feeder membawa fraksi kasar ke crusher sekunder.']);
cut('secondary',2,'Sekunder',[2,7,'Peremukan sekunder','Satu cone crusher HP900 memperkecil fraksi kasar dari sekitar 16 cm menjadi 4,5 cm.',
 [-27.1,10.35,8.4],[-30.7,5.35,0],[-29.4,7.81,6.36],[-31,5.46,0],44,'HP900',[-31,5.77,.87],
 'Pada secondary crushing, gerak kerucut menekan bijih ke dinding ruang peremuk. Hasilnya jatuh ke CV002 bersama bijih yang lolos dari ayakan primer.']);
cut('cv2',2,'CV002',[2,6,'Dua aliran bertemu','CV002 mengangkut bijih dari ayakan primer dan crusher sekunder menuju ayakan sekunder.',
 [-26,10.2,9.3],[-25,6.17,0],[-18.2,15,8],[-17.5,9.8,0],46,'CV002',[-22,6.3,0],
 'CV002 menerima kedua fraksi tersebut. Di ujung conveyor, bijih masuk ke secondary screen bersama aliran balik dari CV005.']);
cut('screen',2,'Ayakan II',[2,8,'Ayakan sekunder','Bijih yang tertahan pada ayakan 30 dan 19 mm masuk ke CV003. Yang lolos turun ke CV006.',
 [-10,16,10],[-14,8.35,0],[-8.1,11.7,7.2],[-13.62,8.2,.54],46,'Secondary screen',[-13.7,8.6,.82],
 'Secondary screen menerima umpan CV002 dan aliran balik CV005. Material yang masih terlalu besar dialihkan ke peremukan tersier melalui CV003 dan CV004. Material yang lolos dari dek bawah masuk ke CV006.']);
cut('cv3',2,'CV003',[2,5,'Jalur bijih kasar','CV003 membawa bijih yang tertahan di ayakan sekunder menuju titik transfer ke CV004.',
 [-2,14,4],[-14,7,5],[-4,11,14],[-14,6,11],48,'CV003',[-14,6.07,8],
 'CV003 membawa fraksi kasar keluar dari gedung pengayakan sekunder. Di titik transfer, bijih jatuh ke CV004 dan berbelok menuju surge bin.']);
cut('cv4',2,'CV004',[2,6,'Menuju surge bin','CV004 mengangkat bijih ke penampung sementara di atas dua crusher tersier.',
 [-12,11,24],[-16.6,6.67,14],[-23,17.9,23],[-24.9,10.82,14],48,'CV004',[-20,8.3,14],
 'Surge bin menerima bijih dari CV004. Dua belt feeder di bawah bin membagi umpan ke masing-masing cone crusher HP900.']);
cut('tertiary',2,'Tersier',[2,8,'Peremukan tersier','Dua cone crusher HP900 memperkecil bijih dari sekitar 4,5 cm menjadi kurang dari 2 cm.',
 [-40,10.7,19.3],[-28,5.84,14],[-36,6.8,13],[-28,4.95,14],47,'2 × HP900',[-28,5.17,14],
 'Pada tertiary crushing, kedua unit bekerja paralel. Hasil peremukan jatuh ke CV005 untuk diperiksa lagi di ayakan sekunder.']);
cut('cv5',2,'CV005',[2,7,'Kembali ke ayakan','CV005 membawa hasil peremukan tersier kembali ke ayakan sekunder untuk diperiksa lagi.',
 [-37,14,10],[-28,3.42,7.3],[-35.8,11,-1],[-27.84,4.63,.86],50,'CV005',[-28,3.62,6],
 'CV005 mengembalikan hasil crusher tersier ke jalur masuk ayakan sekunder. Fraksi yang masih kasar mengulangi siklus CV003–CV004, peremukan tersier dan CV005 sampai lolos ayakan.']);
cut('cv6',2,'CV006',[2,6,'Jalur bijih halus','Bijih yang lolos ayakan sekunder jatuh ke CV006. Conveyor ini membawanya ke fine ore bin.',
 [-7,6.1,9.6],[-11,3.8,0],[-1.5,12,10],[-4.6,8.7,0],46,'CV006',[-7,6.7,0],
 'CV006 menerima fraksi halus dari bawah ayakan sekunder. Kapur ditambahkan di atas jalur ini sebelum material mencapai fine ore bin.']);
cut('lime',2,'Kapur',[2,8,'Penambahan kapur','Lime feeder menakar kapur dari silo dan menaburkannya ke bijih di CV006 sebelum pelindian.',
 [-4,14,11],[-9.45,9.38,-3],[-10.87,8.21,4.14],[-9.8,5.94,-.11],43,'Lime feeder',[-9.8,7.23,-.11],
 'Lime addition membantu menjaga kondisi basa saat pelindian. Dari silo, kapur keluar melalui lime feeder dan bercampur dengan bijih di CV006. Perhatikan bahaya debu kapur dan pergerakan telehandler di area ini.']);
cut('fob',2,'FOB',[2,7,'Dari FOB ke truk','Fine ore bin menampung bijih yang telah diberi kapur. Feeder memuatnya ke truk menuju heap leach.',
 [15,12.7,23],[4.6,6.4,0],[9,7.53,17],[5.1,5.8,0],43,'Fine ore bin',[5,8.4,3.48],
 'Fine ore bin (FOB) berkapasitas 2.500 ton. Dua load-out feeder mengatur pemuatan bijih ke truk yang mengangkutnya ke heap leach pad.']);
cut('toPad',3,'Angkut',[3,7,'Dari OPP ke pad','Truk membawa bijih hasil peremukan dari fasilitas pemuatan menuju area penumpukan.',[14,6.5,14],[6,2.84,0],[17,5.45,14],[14.4,2.65,0],45,'Hauling',[10,3.3,0],'Sesudah bijih melewati ayakan dan penambahan kapur, truk menerima muatan dari FOB. Tujuannya mengikuti urutan penumpukan pada pad.']);
cut('pad',3,'Pad',[3,7,'Area heap leach','Di atas pad berlapis kedap, bijih ditumpuk, diirigasi, lalu larutannya dikumpulkan.',
 [6,36,37],[40,3.5,0],[27,27,38],[43,3,1],47,'Heap leach pad',[40,7.9,-8],
 'Urutannya dimulai dengan penumpukan dan perataan bijih. Larutan pelindi kemudian meresap ke lapisan drainase, lalu mengalir menuju kolam pengumpul.']);
cut('liner',3,'Lapisan',[3,10,'Di bawah tumpukan','Tanah liat dan geomembran HDPE melapisi dasar pad. Di atasnya, kerikil mengalirkan larutan ke pipa pengumpul.',[43,3.5,10],[47,1.62,3.4],[46.5,1.69,7.43],[46.28,1.05,3.65],42,'Lapisan pad',[46.8,1.02,4],'Dari bawah ke atas terdapat tanah dasar, tanah liat, geomembran HDPE, kerikil drainase dengan pipa berlubang, lalu bijih. Penampang ini memperbesar lapisan tipis agar terlihat.']);
cut('dump',3,'Stacking',originals[0]);
cut('grade',3,'Dozing',[3,9,'Menghamparkan bijih','Setelah truk keluar, dozer mendorong dan meratakan tumpukan agar ketebalannya sesuai desain.',[18,16,-5],[30,9.2,-13],[20,12.4,1],[30,9.3,-6],43,'Dozer',[30,9.6,-9],'Spreading menyebarkan bijih dan dozing meratakan permukaan. Ripping menggemburkan bagian yang padat. Urutan pekerjaan mengikuti desain tiap lift atau lapisan penumpukan.']);
cut('hcn',3,'Zona HCN',[3,9,'Sebelum irigasi','Cek peta HCN yang berlaku, izin dan detektor bersama pendamping. Jika alarm berbunyi, segera tinggalkan area paparan.',
 [31,39,18],[43,7,-9],[46,29,13],[47,7,-8],48,'Peta HCN · arsip',[46,8,-8],
 'Peta menunjukkan kondisi saat pengukuran. Warna di peta lama tidak menentukan izin masuk hari ini.']);
cut('irrigation',3,'Pipa',[3,8,'Menyiapkan irigasi','Pipa cabang menghubungkan jalur utama dengan wobbler. Tim memeriksa sambungan dan kondisi penyebar sebelum irigasi.',[29,23,8],[45,8,-7],[54,14,9],[52,8,-4],45,'Pipa & wobbler',[48,8.95,-2],'Jaringan dipasang bertahap. Pemeliharaan mencakup pemeriksaan pipa, sambungan dan sebaran larutan. Animasi memperlihatkan susunan jaringan secara skematis.']);
cut('leach',3,'Irigasi',originals[1]);
cut('pond',3,'PLS',[3,7,'Dari pad ke kolam','Larutan kaya emas dan perak dari dasar tumpukan mengalir ke kolam PLS.',
 [41,5.2,25],[54.1,1.7,12.3],[48,3.1,22.4],[55,1.35,12.4],43,'Aliran PLS',[55,1.61,11.6],
 'PLS adalah pregnant leach solution. Kolam ini menampung larutan kaya logam sebelum pemompaan ke kolom karbon aktif.']);
originals[2][2]='Pemompaan ke ADR';originals[2][3]='Pompa mengirim larutan PLS dari kolam ke rangkaian kolom karbon aktif.';originals[2][9]='Pompa PLS';originals[2][10]=[64,1.5,16];originals[2][4]=[41,12,36];originals[2][5]=[56,1.5,17];
cut('ils',3,'ILS',[3,8,'Dua jalur larutan','PLS membawa logam ke ADR. Larutan berkadar menengah di kolam ILS dapat kembali ke pad untuk irigasi.',[36,19,39],[32,1.21,19],[18,15,30],[33,2,16],47,'Sirkulasi ILS',[33,1.48,22],'PLS berarti pregnant leach solution. ILS berarti intermediate leach solution. Pipa yang disorot menunjukkan jalur kembali ILS ke irigasi sel baru.']);
cut('pondGuard',3,'Akses',[3,9,'Batas aman kolam','Pagar membatasi akses ke kolam larutan proses. Terjatuh ke kolam dapat menyebabkan paparan sianida sekaligus tenggelam.',[37,3.85,37],[42,1.48,30],[42,2.1,35.1],[42,1.28,30],46,'Risiko & mitigasi',[42.48,1.35,30.1],'Ikuti jalur yang ditentukan, patuhi rambu dan pembatas, serta gunakan APD sesuai ketentuan. Jangan mendekat tanpa izin. Pekerjaan di dekat air memerlukan izin kerja.']);
cut('treat',3,'SWP',[3,9,'Saat air berlebih','Kolam SWP menampung air berlebih. Jika perlu diolah, air melalui kolom scavenger dan pengolahan sebelum masuk ke ECD.',[21,18,55],[33,2,39],[55,16,56],[49,1.8,39],50,'Pengolahan air',[40,2,39],'Stormwater pond (SWP) dapat menampung air yang mengandung sisa logam dan sianida. Kolom scavenger menangkap sisa logam. Setelah pengolahan dan pemeriksaan mutu, air ditampung di Environmental Control Dam (ECD). Pelepasan air tidak berlangsung otomatis.']);
cut('pump',3,'Pompa',originals[2]);

cut('gate',4,'Akses ADR',[4,8,'Masuk area ADR','Sebelum menuju kolom karbon, pastikan induksi dan izin masuk sudah lengkap. Ikuti pemeriksaan saat masuk dan keluar.',
 [79,4.4,38],[86,1.78,26.4],[85.2,1.85,34.6],[86,1.87,27],43,'Security Check',[86,1.79,27.5],
 'Petugas memeriksa personel dan kendaraan. Akses kendaraan memerlukan izin tersendiri.']);
cut('carbon',4,'Adsorpsi',originals[3]);
cut('wash',4,'Pembilas',[4,9,'Kenali lampu hijau','Lampu hijau menandai pancuran darurat dan pembilas mata. Kenali jalurnya sebelum bekerja di dekat reagen.',
 [92.76,2.58,22.73],[95.18,1.64,17.2],[95.86,1.92,21.45],[95.21,1.62,17.32],44,'Shower & eyewash',[95,1.51,17.39],
 'Bila terkena percikan, segera mulai membilas dan minta bantuan medis. Lihat petunjuk pada SDS bahan.']);
cut('elute',4,'Elusi',originals[4]);cut('regen',4,'Regenerasi',[4,8,'Karbon digunakan kembali','Setelah elusi, karbon dipanaskan dalam kiln untuk memulihkan daya serapnya. Larutan kaya logam melanjutkan perjalanan ke electrowinning.',[96,7,35],[106,2.45,23],[109,5.6,34],[106,2.38,23],43,'Kiln regenerasi',[106,2.6,24.1],'Karbon dan larutan mengikuti dua jalur berbeda. Karbon yang diregenerasi dan didinginkan dapat digunakan lagi untuk adsorpsi. Larutan hasil elusi membawa logam ke sel elektrolisis.']);
cut('ew',5,'Elektrolisis',originals[5]);
cut('fire',5,'Peleburan',[5,7,'Peleburan endapan','Endapan dari katode dicuci, disaring, lalu dikeringkan sebelum dilebur di dalam tungku.',
 [126.31,8.5,17.78],[131,4.6,13],[130.11,8.63,19.4],[131,4.94,13.51],45,'Tungku',[131,4.9,13.64],
 'Panas melelehkan muatan di dalam tungku. Pada tahap peleburan, logam dipisahkan dari terak sebelum dipindahkan ke cetakan.']);
cut('pour',5,'Cetak',originals[6]);cut('bar',5,'Doré',originals[7]);
cuts.splice(cuts.findIndex(c=>c.id==='rom')+1);cuts.forEach((c,i)=>{c.index=i});Object.values(shots).forEach(r=>{if(!cuts.includes(r)){r.start=1e9;r.index=cuts.length-1}});let duration=0;cuts.forEach(a=>{a.start=duration;duration+=a[1]});
const phase=id=>Math.min(1,Math.max(0,(time-shots[id].start)/shots[id][1]));

const $=s=>document.querySelector(s), canvas=$('canvas'), dialog=$('dialog'), reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let section=$('section'),jump,time=0,chapter=-1,playing=true,speed=1,dirty=true,resumeAfter=false,rendererReady=false;
const paths={
minus:'M5 12H19',restore:'M5 19L18 6M7 6H18V17',
learn:'M12 6Q8 3 2 5V19Q8 17 12 20Q16 17 22 19V5Q16 3 12 6V20',
gear:'M3 7H6M10 7H21M3 17H14M18 17H21M10 7A2 2 0 1 1 6 7A2 2 0 1 1 10 7M18 17A2 2 0 1 1 14 17A2 2 0 1 1 18 17',
prev:'M6 5v14M18 5 8 12l10 7Z',next:'M18 5v14M6 5l10 7-10 7Z',pause:'M6 4h4v16H6zM14 4h4v16h-4z',play:'M6 3 21 12 6 21Z',
full:'M4 9V4h5M15 4h5v5M4 15v5h5M20 15v5h-5',exit:'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5',
plus:'M4 12h16M12 4v16',close:'M5 5l14 14M19 5 5 19',chev:'M9 6l6 6-6 6',replay:'M4 10a8 8 0 1 1 1 7M4 4v6h6'};
const svg=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="'+(['pause','play'].includes(k)?.5:1.75)+'" fill="'+(['pause','play','prev','next'].includes(k)?'currentColor':'none')+'"><path d="'+paths[k]+'"/></svg>';
function hint(b,txt){b.dataset.tip=txt;b.setAttribute('aria-label',txt)}
function icon(k,txt,id=k){let b=$('#'+id);b.innerHTML=svg(k);hint(b,txt)}
function button(parent,txt,fn,cl=''){let b=document.createElement('button');b.innerHTML=txt;b.onclick=fn;b.className=cl;parent.append(b);return b}
// Original field-style sound effects. Each track has a crossfaded loop seam.
const ambience=(()=>{
 const button=$('#audioBtn'),level=$('#volume'),AC=globalThis.AudioContext||globalThis.webkitAudioContext;
const clips=window.__clips;
 let ctx,master,layers=[],muted=false,started=false,error=false,ready=0;
 let mix=[.79,.09,.04,0,0];
 function display(){
  const on=started&&!muted&&ctx?.state==='running'&&+level.value>0&&!error;
  button.setAttribute('aria-pressed',String(!!on));
  hint(button,error?'Suara tidak tersedia':on?'Matikan suara':'Aktifkan suara');
  button.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3Z"/><path d="'+(on?'M16 8q4 4 0 8M19 5q7 7 0 14':'M16 9l6 6m0-6-6 6')+'"/></svg>'
 }
 function ramp(node,n,t){if(!node)return;const p=node.gain;p.setTargetAtTime(n,ctx.currentTime,t)}
 function sync(){
  if(!ctx)return;
  ramp(master,playing&&rendererReady&&!document.hidden&&!muted?+level.value/100:0,.045)
 }
 function scene(row){
  let id=row.id;
  mix=([[.77,.1,.06,0,0],[.53,.68,.03,0,0],[.25,.14,.74,0,0],[.42,.11,.12,.53,0],[.16,.06,.37,.39,0],[.035,0,.24,0,.13]][row[0]]).slice();
  if(row.guide)mix=[.45,.045,.035,0,0];
  if(['load','road','dump','rom','fob','toPad','grade'].includes(id))mix=[.32,.92,.13,0,0];
  if(['pit','map','opp','pad'].includes(id))mix=[.77,.23,.16,.04,0];
  if(['jaw','tertiary','secondary','screen','primary'].includes(id))mix=[.13,.12,.97,0,0];
  if(['pond','leach','pump','ils','pondGuard','treat'].includes(id))mix=[.27,.03,id==='pump'?.38:.08,.88,0];
  if(id==='gate')mix=[.46,.13,.16,0,0];
  if(id==='fire'||id==='pour')mix=[0,0,.16,0,id==='fire'?.94:.72];
  if(id==='regen')mix=[.1,.1,.48,0,.48];if(id==='bar')mix=[.08,0,.1,0,.24];
  layers.forEach((g,i)=>ramp(g,mix[i],.36))
 }
 function boot(){
  if(!AC||ctx)return;
  ctx=new AC();master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);
  ctx.onstatechange=()=>{if(ctx.state==='running')started=true;display();sync()};
  started=ctx.state==='running';
  clips.forEach(async (data,i)=>{
   try{
    const bytes=Uint8Array.from(atob(data),v=>v.charCodeAt(0));
    const buffer=await ctx.decodeAudioData(bytes.buffer);
    const s=ctx.createBufferSource(),g=ctx.createGain();layers[i]=g;g.gain.value=0;
    s.buffer=buffer;s.loop=true;s.connect(g);g.connect(master);s.start(0);ready++;
    ramp(g,mix[i],.32);sync()
   }catch(e){console.warn('Audio',i,e);if(!ready&&++failures===clips.length){error=true;display()}}
  });
  display();sync()
 }
 let failures=0;
 function unlock(){
  if(muted||error||!AC)return;
  try{boot();if(ctx.state!=='running')ctx.resume().then(()=>{started=true;display();sync()}).catch(display);
   else{started=true;display();sync()}
  }catch(e){error=true;display()}
 }
 function init(){
  if(!AC){button.hidden=true;return}
  try{boot()}catch(e){display()}
  const gesture=e=>{if(!e.target.closest?.('#audioBtn,#volume')&&!muted&&ctx?.state!=='running')unlock()};
  for(const k of ['pointerdown','pointerup','keydown','click'])document.addEventListener(k,gesture,true);
  document.addEventListener('visibilitychange',sync);
  button.onclick=()=>{
   if(ctx?.state==='running'&&!muted&&+level.value>0)muted=true;
   else{muted=false;if(+level.value===0)level.value=60;unlock()}
   display();sync()
  };
  level.oninput=()=>{muted=+level.value===0;if(!muted)unlock();display();sync()}
 }
 return {scene,sync,init}
})();

function play(on){playing=on;ambience.sync();icon(time>=duration?'replay':on?'pause':'play',time>=duration?'Putar ulang':on?'Jeda':'Putar','play');dirty=true}
const two=x=>String(x).padStart(2,'0'),clock=x=>two(Math.floor(x/60))+':'+two(Math.floor(x%60));
// Keep the live controls and callbacks so a folded question retains its answer and score.
const parked={material:[],quiz:[]},tray=$('#cardTray'),showBrief=$('#showBrief'),showMaterial=$('#showMaterial'),showQuiz=$('#showQuiz');
let briefFolded=false;
function syncTray(){
 const material=parked.material.at(-1),test=parked.quiz.at(-1);
 showBrief.hidden=!briefFolded||!cuts[chapter]?.guide;
 showMaterial.hidden=!material;showQuiz.hidden=!test;
 if(material){
  showMaterial.innerHTML=svg('restore')+'Materi'+(parked.material.length>1?' ('+parked.material.length+')':'');
  showMaterial.title='Tampilkan kembali '+material.title;
  showMaterial.setAttribute('aria-label',showMaterial.title)
 }
 if(test){
  showQuiz.innerHTML=svg('restore')+(test.progress?'Latihan '+test.progress:'Hasil');
  showQuiz.title='Tampilkan kembali '+test.topic;
  showQuiz.setAttribute('aria-label',showQuiz.title)
 }
 tray.hidden=showBrief.hidden&&showMaterial.hidden&&showQuiz.hidden;
 $('main').dataset.tray=String(!tray.hidden)
}
function foldBrief(hide){
 const box=$('#brief');
 briefFolded=hide;box.hidden=hide||!cuts[chapter]?.guide;
 syncTray();
 if(hide)showBrief.focus({preventScroll:true});
 else{box.scrollTop=0;box.querySelector('.fold')?.focus({preventScroll:true})}
}
function minimizePanel(){
 if(!dialog.open)return;
 const kind=dialog.dataset.quiz==='true'?'quiz':'material';
 const snap={
  section,topic:$('#topic').textContent,title:dialog.dataset.title,guide:dialog.dataset.guide,
  progress:dialog.dataset.progress,top:section.scrollTop,
  maps:Array.from(section.querySelectorAll('.mapView'),node=>[node,node.scrollLeft,node.scrollTop])
 };
 parked[kind].push(snap);
 const blank=document.createElement('section');
 section.replaceWith(blank);section=blank;
 syncTray();dialog.close();
 (kind==='quiz'?showQuiz:showMaterial).focus({preventScroll:true})
}
function restorePanel(kind){
 const snap=parked[kind].pop();
 if(!snap)return;
 if(!dialog.open){resumeAfter=playing;play(false)}
 section.replaceWith(snap.section);section=snap.section;
 $('#topic').textContent=snap.topic;
 Object.assign(dialog.dataset,{quiz:String(kind==='quiz'),title:snap.title,guide:snap.guide,progress:snap.progress});
 dialog.setAttribute('aria-label',snap.title);
 if(!dialog.open)dialog.showModal();
 $('#minCard').focus({preventScroll:true});section.scrollTop=snap.top;
 for(let [node,x,y] of snap.maps){node.scrollLeft=x;node.scrollTop=y}
 syncTray()
}
showBrief.innerHTML=svg('restore')+'Ringkasan';
showBrief.onclick=()=>foldBrief(false);
showMaterial.onclick=()=>restorePanel('material');
showQuiz.onclick=()=>restorePanel('quiz');
$('#minCard').innerHTML=svg('minus');$('#minCard').onclick=minimizePanel;
syncTray();

function openPanel(eyebrow,title,desc=''){
 dialog.dataset.guide='false';dialog.dataset.quiz='false';dialog.dataset.progress='';dialog.dataset.title=title;dialog.setAttribute('aria-label',title);
 if(!dialog.open){resumeAfter=playing;play(false);dialog.showModal()}
 $('#topic').textContent=eyebrow;section.innerHTML='<h2>'+title+'</h2>'+(desc?'<p>'+desc+'</p>':'');section.scrollTop=0
}
function action(txt,fn){return button(section,txt+svg('chev'),fn)}
function back(){button(section,'Kembali ke materi',library,'primary')}
$('#guides').onchange=()=>$('body').dataset.guides=$('#guides').checked?'on':'off';
function greet(host,text){
 info('<div class="guideHero" data-host="'+host+'"><div><strong>'+host+'</strong><span>'+text+'</span></div></div>')
}
function library(){
 openPanel('Pani Gold Mine','Materi induksi');greet('FAQIH','Pilih area yang ingin Anda jelajahi, dari pit hingga Gold Room.');
 action('Induksi keselamatan · 6 topik',guideHub);action('Alur pengolahan',contents);action('Diagram dan peta · 7 gambar',referenceMenu);action('Keselamatan area · 11 topik',hazardHub);action('Tanggap darurat',()=>hazardPanel(10));action('Jalur OPP · CV001–CV006',circuit);action('Istilah proses',glossary);
 action('Titik kumpul dan denah',()=>guidePanel(3));action('Kontak dan kanal radio',()=>guidePanel(4));action('Peta lalu lintas',()=>guidePanel(5));
 button(section,parked.quiz.length?'Buka kembali latihan':'Mulai latihan',()=>question(0,0),'primary');
 section.insertAdjacentHTML('beforeend','<p class="note">Simulasi edukatif berdasarkan materi induksi Processing Plant Pani. Tata letak, durasi, dan warna aliran disederhanakan. Konfirmasikan ketentuan keselamatan dan tanggap darurat dengan SOP site terbaru sebelum induksi resmi.</p>')
}
const circuitRows=[
 ['Penerimaan bijih','rom','ROM bin','Pani Ridge dan Baganite → ROM'],
 ['','apron','Apron feeder','Mengatur pasokan bijih'],
 ['','grizzly','Grizzly','Butiran kecil langsung ke CV001'],
 ['Peremukan dan pengayakan','jaw','Jaw crusher','80 cm → 16 cm'],
 ['','cv1','CV001','Jaw crusher dan grizzly → ayakan primer'],
 ['','primary','Ayakan I','100 / 50 mm · yang lolos ke CV002'],
 ['','secondary','HP900 × 1','16 cm → 4,5 cm'],
 ['','cv2','CV002','Hasil tahap sekunder → ayakan sekunder'],
 ['','screen','Ayakan II','30 / 19 mm · dua jalur keluar'],
 ['Bijih tertahan · diayak kembali','cv3','CV003','Ayakan sekunder → titik transfer'],
 ['','cv4','CV004','Titik transfer → surge bin'],
 ['','tertiary','HP900 × 2','4,5 cm → kurang dari 2 cm'],
 ['','cv5','CV005','Hasil tersier → kembali ke ayakan II'],
 ['Bijih lolos · menuju pemuatan','cv6','CV006','Dari ayakan II melewati titik kapur'],
 ['','lime','Lime addition','Silo → lime feeder → bijih di CV006'],
 ['','fob','FOB','2.500 ton · pemuatan ke truk']
];
function circuit(){
 openPanel('Mining Pit  /  OPP','Jalur bijih','Pilih alat atau conveyor untuk melihat tahapnya.');
 for(let [heading,id,name,txt] of circuitRows){
  if(heading)section.insertAdjacentHTML('beforeend','<h3 class="indexGroup">'+heading+'</h3>');
  button(section,'<b>'+name+'</b><span>'+txt+'</span>'+svg('chev'),()=>{
   if(!rendererReady)return detail(shots[id].index);
   jump(shots[id].index);resumeAfter=!reduce;dialog.close()
  },'circuitRow')
 }
 section.insertAdjacentHTML('beforeend','<p class="note">Acuan alur dan ukuran bijih mengikuti materi induksi Pani, halaman 20, 31, 34, 58 dan 60. Bentuk alat, jarak dan waktu tempuh disederhanakan.</p>');
 back()
}
lessons[1][5].push([0,0,'Lime addition','Area kapur','Di sekitar silo dan lime feeder terdapat bahaya debu kapur dan pergerakan telehandler.']);
quiz.push(
 ['Apa tanda bahwa sebuah bongkahan akan masuk ke jaw crusher?',['Bongkahan tertahan di atas grizzly','Bongkahan lolos dari ayakan sekunder','Bongkahan sudah melewati FOB'],0,'Grizzly meloloskan butiran kecil ke CV001. Bongkahan yang tertahan masuk ke jaw crusher.'],
 ['Ke mana bijih yang tertahan di ayakan sekunder dibawa?',['Langsung ke FOB','Kembali ke ROM','Ke surge bin melalui CV003 dan CV004'],2,'Dua cone crusher tersier meremukkan bijih. CV005 membawanya kembali untuk diayak.'],
 ['Di mana kapur ditambahkan sebelum pemuatan ke truk?',['Pada CV001','Pada CV006','Pada CV003'],1,'Lime feeder menyalurkan kapur ke bijih halus di CV006 sebelum mencapai FOB.']
);
function contents(){openPanel('Materi','Alur pengolahan');
 cuts.forEach((c,i)=>{
 if(!i||c.id==='map'||cuts[i-1][0]!==c[0])section.insertAdjacentHTML('beforeend','<h3 class="indexGroup">'+(c.guide||c.id==='welcome'?'Induksi':stages[c[0]])+'</h3>');
 action('<span><b>'+two(i+1)+'</b>　'+c[2]+(c.guide?.topic===2?' · '+c.short:'')+'</span>',()=>detail(i))
 });back()}
function detail(i){
 let c=cuts[i];if(c.guide)return guidePanel(c.guide.topic,c.guide.offset);openPanel(two(i+1)+' / '+names[c[0]],c[2],c[11]);
 action('Semua tahap',contents);
 if(rendererReady)button(section,i===chapter?'Kembali ke tur':'Lihat adegan',()=>{if(i!==chapter){jump(i);resumeAfter=true}dialog.close()},'primary');
 if(c.id==='screen'){
  for(let [key,txt] of [['cv3','Tertahan · CV003 ke crusher tersier'],['cv6','Lolos · CV006 ke penambahan kapur']]){
   action(txt,()=>{if(!rendererReady)return detail(shots[key].index);jump(shots[key].index);resumeAfter=!reduce;dialog.close()})
  }
 }
 const ref=refFor(c);action('Diagram · '+plantRefs[ref][0],()=>referenceView(ref));
 for(let k of topicsFor(c))action('K3 · '+hazardNames[k],()=>hazardPanel(k));
 if(c[0]===2)action('Jalur OPP · CV001–CV006',circuit);
 if(c[0]>=2){
  const area=Math.min(2,c[0]-2);
  action('Titik kumpul '+guideAreas[area],()=>guidePanel(3,area+1));
  action('Kontak dan radio '+guideAreas[area],()=>guidePanel(4,area));
  action('Lalu lintas dan akses '+guideAreas[area],()=>guidePanel(5,area))
 }
}
function folds(data){for(let [q,a] of data)section.insertAdjacentHTML('beforeend','<details><summary>'+q+'</summary><p>'+a+'</p></details>');back()}
function glossary(){openPanel('Materi','Istilah proses');folds([
 ['Ore · Bijih','Batuan yang mengandung mineral bernilai untuk diolah.'],
 ['Mining pit · Tambang terbuka','Area penggalian berjenjang tempat bijih dimuat ke truk untuk diangkut menuju ROM.'],
 ['ROM · Run of Mine','Bijih dari tambang yang belum diremukkan.'],
 ['OPP · Ore Preparation Plant','Area peremukan dan pengayakan untuk menyiapkan bijih sebelum pelindian.'],
 ['Apron feeder · Pengumpan pelat','Pelat baja yang bergerak mengatur aliran bijih dari ROM bin ke grizzly.'],
 ['Vibrating grizzly · Pemisah awal','Susunan batang yang bergetar. Bongkahan menuju jaw crusher, sedangkan butiran kecil jatuh ke CV001.'],
 ['Crushing · Peremukan','Rahang pada tahap primer dan kerucut pada tahap sekunder serta tersier memperkecil batuan.'],
 ['Screening · Pengayakan','Ukuran bukaan dek menentukan butiran yang tertahan dan yang lolos. Material kasar dari ayakan sekunder kembali ke tahap tersier.'],
 ['Surge bin · Penampung sementara','Menerima bijih dari CV004 dan memasok dua crusher tersier melalui dua belt feeder.'],
 ['Lime addition · Penambahan kapur','Lime feeder menakar kapur dari silo ke CV006 sebelum bijih masuk ke FOB.'],
 ['FOB · Fine Ore Bin','Penampung bijih hasil peremukan sebelum dimuat ke truk.'],
 ['HLO · Heap Leach Operation','Penumpukan bijih dan pelindian di atas pad berlapis kedap.'],
 ['PLS · Pregnant Leach Solution','Larutan kaya emas dan perak dari pelindian yang dialirkan ke ADR.'],
 ['ILS · Intermediate Leach Solution','Larutan berkadar menengah yang digunakan kembali untuk irigasi.'],
 ['BLS · Barren Leach Solution','Larutan yang kadar logamnya sudah berkurang setelah adsorpsi.'],
 ['ADR · Adsorption, Desorption, Recovery','Rangkaian penangkapan logam pada karbon, pelepasan dari karbon, dan perolehan kembali logam.'],
 ['CIC · Carbon in Column','Kolom berisi karbon aktif yang menangkap logam terlarut.'],
 ['Doré','Batangan campuran emas dan perak sebelum pemurnian.']])}
function safety(){openPanel('Materi','Keselamatan dan APD','Selalu ikuti arahan pendamping dan SOP site yang berlaku.');
 action('Induksi keselamatan · 6 topik',guideHub);
 folds(lessons.slice(1).map(l=>[l[0]==='Safety'?'APD dan keadaan darurat':l[0]+' · '+l[1],l[5].map(x=>'<b>'+x[3]+'</b><br>'+x[4]).join('</p><p>')]))}
quiz.unshift(['Ke mana bijih dari pit dibawa sebelum masuk ke crusher?',['Area penerimaan ROM','Kolam PLS','Kolom elusi'],0,'Truk mengangkut bijih dari area gali ke ROM sebelum bijih masuk ke tahap peremukan.'],['Setelah pelindian, apa yang membawa emas menuju ADR?',['Bijih di atas conveyor','Larutan dari kolam PLS','Karbon dari kolom elusi'],1,'Emas dan perak terlarut mengalir bersama larutan PLS ke kolom adsorpsi.'],
['Apa peran karbon aktif dalam proses adsorpsi?',['Menangkap logam terlarut','Meremukkan bijih','Mencetak doré'],0,'Pada tahap adsorpsi, logam terlarut menempel pada karbon aktif.']);
function question(i,score){
 if(i===0&&parked.quiz.length)return restorePanel('quiz');
 if(i===quiz.length){openPanel('Hasil latihan',score+' dari '+i+' jawaban benar');dialog.dataset.quiz='true';greet('FAQIH',score===i?'Semua jawaban benar. Terima kasih sudah mengikuti induksi bersama kami.':'Terima kasih sudah berlatih. Tinjau lagi topik yang belum Anda kuasai.');action('Ulangi latihan',()=>question(0,0));back();return}
 let [q,opts,ans,reason]=quiz[i];openPanel('Latihan   '+(i+1)+' / '+quiz.length,q);
 dialog.dataset.quiz='true';dialog.dataset.progress=(i+1)+'/'+quiz.length;
 let buttons=opts.map((s,j)=>button(section,s,()=>{
 buttons.forEach((b,k)=>{b.disabled=true;if(k===ans)b.className='correct';else if(k===j)b.className='bad'});
 section.insertAdjacentHTML('beforeend','<p role="status"><b>'+(ans===j?'Benar. ':'Belum tepat. ')+'</b>'+reason+'</p>');
 button(section,i===quiz.length-1?'Lihat hasil':'Lanjut',()=>question(i+1,score+Number(ans===j)),'primary').focus()
 }));
 buttons.forEach((b,j)=>b.dataset.letter=String.fromCharCode(65+j))
}
$('#close').onclick=()=>dialog.close();dialog.onclose=()=>{if(rendererReady&&!dialog.open)play(resumeAfter)};
dialog.onclick=e=>{if(e.target!==dialog)return;let b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()};
icon('close','Tutup');icon('gear','Pengaturan');icon('full','Layar penuh');icon('prev','Tahap sebelumnya');icon('next','Tahap berikutnya');hint($('#speed'),'Kecepatan');
$('#learn').insertAdjacentHTML('afterbegin',svg('learn'));$('#learn').onclick=library;
function failed(){
 rendererReady=false;playing=false;ambience.sync();let l=$('#loading');l.hidden=false;l.style.opacity=1;
 l.innerHTML='<div class="eyebrow">Pani Gold Mine</div><h2>Tur 3D memerlukan WebGL 2</h2><p>Buka file di Chrome atau Edge dengan akselerasi grafis aktif.</p>';
 button(l,'Baca alur dan materi',library);button(l,'Coba lagi',()=>location.reload())
}
// Only the original location photos and map graphics are embedded. All teaching content is HTML.
const siteArt=window.__siteArt;
const safetyPaths={
 shelter:'M2 11L12 3L22 11M5 10V21H19V10M9 15L11 17L15 13',
 laptop:'M4 16V5H20V16M4 16H20L22 19V20H2V19L4 16ZM10 18H14',
 mobile:'M8 2H16Q18 2 18 4V20Q18 22 16 22H8Q6 22 6 20V4Q6 2 8 2ZM10 5H14M11 19H13',
 eye:'M2 12Q6 5 12 5Q18 5 22 12Q18 19 12 19Q6 19 2 12ZM15 12A3 3 0 1 1 9 12A3 3 0 1 1 15 12',
 timer:'M10 2H14M12 2V5M18 7L20 5M21 14A9 9 0 1 1 3 14A9 9 0 1 1 21 14M12 9V14L15 16',
 radio:'M6 3V8M4 8H16V22H4ZM7 12H13M7 15H13M18 3Q22 6 19 10M15 4L16 5',
 phone:'M4 3H8L10 8L7 10Q9 15 14 17L16 14L21 16V20Q20 23 14 20Q4 16 2 6Q2 3 4 3Z',
 shield:'M12 2L21 6V11Q21 18 12 22Q3 18 3 11V6ZM8 12L11 15L16 9'
};
function safetyIcon(name){return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+safetyPaths[name]+'"/></svg>'}
function guideScene(row){
 const box=$('#brief'),data=row.guide;
 $('main').dataset.intro=String(!!data);box.hidden=!data||briefFolded;box.replaceChildren();box.scrollTop=0;syncTray();
 $('#mapBack').textContent=data?'Alur 3D':'Alur';
 if(!data)return;
 let num=two(data.topic+1);
 $('#label').textContent='Induksi   /   '+num+' dari 06'+(data.topic===2?'   ·   '+two(data.offset+1)+'–'+two(data.offset+4):'');
 const list=document.createElement('div');list.className='briefLines';box.append(list);
 data.rows.forEach(([mark,txt],i)=>{
  let el=document.createElement('div');el.className='briefLine';
  el.innerHTML='<b>'+(safetyPaths[mark]?safetyIcon(mark):mark)+'</b><span>'+txt+'</span>';list.append(el);
  if(!reduce&&row.index===chapter)el.animate([{opacity:0,transform:'translateX(9px)'},{opacity:1,transform:'none'}],{duration:320,delay:i*65,fill:'backwards'})
 });
 button(box,data.cta+svg('chev'),()=>guidePanel(data.topic,data.topic===2?data.offset:0),'readGuide');
 const fold=button(box,svg('minus'),()=>foldBrief(true),'fold');
 fold.title='Sembunyikan ringkasan';fold.setAttribute('aria-label',fold.title);fold.setAttribute('aria-controls','brief');
}
const guideNames=['Induksi online','Nilai perusahaan','Golden Rules','Titik kumpul','Kontak dan radio','Lalu lintas'];
const guideAreas=['OPP','HLO','ADR'];
function guideHub(){
 openPanel('Pani Gold Mine','Induksi keselamatan');greet('MIMMA','Mulai dengan persiapan sesi, lalu kenali aturan dan jalur evakuasi.');
 guideTitles.forEach((t,k)=>action('<span><b>'+two(k+1)+'</b>　'+t+'</span>',()=>guidePanel(k)));
 if(rendererReady)button(section,'Putar induksi',()=>{jump(0);resumeAfter=true;dialog.close()},'primary');
 action('Keselamatan area · 11 topik',hazardHub);action('Semua materi',library)
}
function info(txt){section.insertAdjacentHTML('beforeend',txt)}
function note(txt){info('<p class="refNote">'+txt+'</p>')}
function flag(txt){info('<p class="verifyNote"><b>Perlu konfirmasi</b><br>'+txt+'</p>')}
function sub(txt){info('<h3 class="indexGroup">'+txt+'</h3>')}
function paragraph(txt){info('<p>'+txt+'</p>')}
function entries(list){info('<ul class="guideList">'+list.map(t=>'<li>'+t+'</li>').join('')+'</ul>')}
function guideTabs(k,active,options){
 let tabs=document.createElement('div');tabs.className='guideTabs';section.append(tabs);
 options.forEach((name,n)=>{
  const value=k===2?n*4:n;
  let el=button(tabs,name,()=>guidePanel(k,value));el.setAttribute('aria-pressed',String(value===active))
 })
}
// Optional session-only self-check. Playback and training access remain unrestricted.
const readyOnline=briefItems.map(()=>false);
function onlineBrief(){
 info('<div class="pauseSafe">'+safetyIcon('shield')+'<span><strong>Utamakan keselamatan.</strong> Jika muncul bahaya, hentikan sesi dan pindah ke tempat aman. Jika terdengar guntur, segera masuk ke bangunan tertutup yang kokoh.</span></div>');
 sub('Jarak mata ke layar');
 info('<div class="deviceGuide">'+deviceGuide.map(([icon,name,amount,d])=>'<div>'+safetyIcon(icon)+'<span>'+name+'</span><strong><small>'+amount+'</small> '+d+'</strong></div>').join('')+'</div>');
 info('<div class="eyeRest">'+safetyIcon('timer')+'<div><strong>Jeda mata 20–20–20</strong><br>Setiap <b>20 menit</b> menatap layar, pandang objek sejauh <b>6 meter</b> (20 kaki) selama <b>20 detik</b>.</div></div>');
 const list=document.createElement('div');list.className='readyList';section.append(list);
 const heading=document.createElement('div');heading.className='readyCount';heading.setAttribute('aria-live','polite');list.append(heading);
 const checks=briefItems.map(([title,txt],n)=>{
  const el=button(list,'<span class="checkArt" aria-hidden="true"><svg viewBox="0 0 18 18"><path d="M3.5 9l3.6 3.6L15 5"/></svg></span><span><strong>'+title+'</strong><span>'+txt+'</span></span>',()=>{readyOnline[n]=!readyOnline[n];refresh()},'selfCheck');
  return el
 });
 function refresh(){
  const count=readyOnline.filter(Boolean).length;
  heading.textContent='Cek kesiapan saya  ·  '+count+' dari '+checks.length;
  checks.forEach((el,i)=>el.setAttribute('aria-pressed',String(readyOnline[i])))
 }
 refresh();
 note('Pemeriksaan mandiri ini opsional. Lanjutkan hanya saat Anda berada di tempat aman dan dapat berkonsentrasi.');
 info('<details class="onlineSources"><summary>Rujukan panduan online</summary>'+
 '<a target="_blank" rel="noopener noreferrer" href="https://ayosehat.kemkes.go.id/tips-penting-bagi-pengguna-ponsel-untuk-merawat-kesehatan-mata">Kemenkes RI · Jarak ponsel dan jeda mata</a>'+
 '<a target="_blank" rel="noopener noreferrer" href="https://www.osha.gov/etools/computer-workstations/components/monitors">OSHA · Posisi dan jarak layar komputer</a>'+
 '<a target="_blank" rel="noopener noreferrer" href="https://www.weather.gov/safety/lightning-tips">National Weather Service · Perlindungan dari petir</a>'+
 '<a target="_blank" rel="noopener noreferrer" href="https://www.nhtsa.gov/risky-driving/distracted-driving">NHTSA · Gangguan saat mengemudi</a>'+
 '<a target="_blank" rel="noopener noreferrer" href="https://www.osha.gov/etools/construction/struck-by">OSHA · Bahaya kendaraan dan alat berat</a></details>')
}
function guidePanel(k,pick){
 if(pick===undefined){
  const zone=cuts[chapter]?.[0]||0;
  pick=k>=3?Math.max(0,Math.min(4,zone)-(k===3?1:2)):0
 }
 openPanel('Induksi   /   '+two(k+1)+' dari 06',guideTitles[k]);dialog.dataset.guide='true';
 if(k===0)onlineBrief();
 if(k===1){
  sub('Visi');paragraph('Menjadi perusahaan berkelas dunia yang bertumbuh secara berkelanjutan, berintegritas dan menciptakan nilai jangka panjang bagi para pemangku kepentingan.');
  sub('Misi');entries(siteMission);sub('Enam nilai GREATNESS');
  for(let [en,id,desc] of siteValues)info('<div class="guidePair"><strong>'+en+' · '+id+'</strong><span>'+desc+'</span></div>');
  note('Materi induksi Pani · hlm. 11–13.')
 }
 if(k===2){
  guideTabs(k,pick,['01–04','05–08','09–12']);
  siteRules.slice(pick,pick+4).forEach(([name,rule],j)=>info('<div class="guideRule"><b>'+two(pick+j+1)+'</b><div><strong>'+name+'</strong><p>'+rule+'</p></div></div>'));
  if(pick<8)action('Aturan '+two(pick+5)+'–'+two(pick+8),()=>guidePanel(2,pick+4));
  note('Ringkasan PGM-HSE-GOL-002 · pembaruan 09/10/2025 · hlm. 14. Gunakan ketentuan site terbaru.')
 }
 if(k===3)assemblyPanel(pick);
 if(k===4)contactsPanel(pick);
 if(k===5)trafficPanel(pick);
 if(rendererReady){
  let dest=cuts.find(c=>c.guide?.topic===k&&(k!==2||c.guide.offset===pick));
  button(section,dest.index===chapter?'Kembali ke adegan':'Putar adegan ini',()=>{
   if(chapter!==dest.index){jump(dest.index);resumeAfter=true}
   dialog.close()
  },'primary')
 }
 if(k>=2)action('Keselamatan area · 11 topik',hazardHub);
 action('Semua topik induksi',guideHub);
 if(k<5)action('Berikutnya · '+guideNames[k+1],()=>guidePanel(k+1));
 else if(rendererReady)action('Lanjut ke alur 3D',()=>{jump(shots.map.index);resumeAfter=true;dialog.close()});
}
function showEmergency(){
 info('<div class="emergencyLine">'+safetyIcon('radio')+'<div><strong>Darurat · ERT</strong><br>CH 01 Emergency</div><strong>0811-4320-2525</strong></div>');
 note('Nomor dan kanal darurat pada materi induksi hlm. 74, 106 dan 161. Konfirmasi dengan site sebelum sesi resmi.')
}
function contactsPanel(idx){
 const area=guideAreas[idx];showEmergency();guideTabs(4,idx,guideAreas);
 if(idx===0){
  sub('OPP · dua fungsi radio');
  entries(['Kontak operasi tercantum di <b>Processing 1 · CH 16</b> pada daftar kontak (hlm. 19).','Untuk izin masuk dan kegiatan di area OPP, materi menyebut <b>PROC2 · CH 17</b> (hlm. 18). Beri tahu operator control room atau pengawas OPP.']);
  flag('Dua nomor tercantum untuk Alvi Imamul Adli. Halaman 19 mencantumkan 082113467359, sedangkan halaman 74 mencantumkan 08113467359. Minta nomor aktif kepada pengawas OPP.')
 }else if(idx===1){
  sub('HLO · kontak operasi');paragraph('<b>Processing 1 · CH 16</b> sesuai daftar kontak Heap Leach pada halaman 107.')
 }else{
  sub('ADR · CH 18');
  flag('Nomor kanal sama, tetapi daftar kontak menyebut Processing 3 (hlm. 135) dan instruksi akses menyebut PROC2 (hlm. 137). Pastikan nama kanal pada radio bersama pengawas ADR sebelum masuk.');
  paragraph('Informasikan rencana masuk kepada operator control room atau pengawas ADR.')
 }
 siteDirectory[area].forEach((team,i)=>{
  sub(i?'Supervisor':'Superintendent');
  for(let [name,phone] of team)info('<div class="personLine"><span>'+name+'</span>'+(phone?'<span>'+phone+'</span>':'<b>Cek nomor</b>')+'</div>')
 });
 note('Kontak internal dari materi induksi. Periksa daftar petugas dan kanal aktif sebelum digunakan.');
 action('Akses dan lalu lintas '+area,()=>guidePanel(5,idx))
}
function siteFigure(key,title,positions=[]){
 const figure=document.createElement('figure');figure.className='siteFigure';section.append(figure);
 const bar=document.createElement('figcaption');bar.textContent=title;figure.append(bar);
 const view=document.createElement('div');view.className='mapView';view.setAttribute('tabindex','0');view.setAttribute('aria-label',title);figure.append(view);
 const layer=document.createElement('div');layer.className='mapLayer '+key;view.append(layer);
 siteArt[key].forEach((uri,i)=>{
  const photo=document.createElement('img');photo.src=uri;photo.draggable=false;photo.alt=i?'':title;
  layer.append(photo)
 });
 let scale=1,drag=null;
 function focus(scaleTo,x=.5,y=.5){
  scale=scaleTo;layer.style.width=scale*100+'%';
  view.scrollLeft=x*layer.offsetWidth-view.clientWidth/2;view.scrollTop=y*layer.offsetHeight-view.clientHeight/2;
  view.dataset.zoom=String(scale!==1);fit.textContent=scale===1?'Perbesar':'Atur ulang';
 }
 const fit=button(bar,'Perbesar',()=>focus(scale===1?2.2:1));
 const btns=document.createElement('div');btns.className='mapTools';figure.append(btns);
 for(let [label,x,y] of positions)button(btns,label,()=>focus(3.3,x,y));
 view.onpointerdown=e=>{if(scale===1||e.pointerType==='touch'||e.button!==0)return;view.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,view.scrollLeft,view.scrollTop]};
 view.onpointermove=e=>{if(!drag)return;view.scrollLeft=drag[2]+drag[0]-e.clientX;view.scrollTop=drag[3]+drag[1]-e.clientY};
 view.onpointerup=view.onlostpointercapture=view.onpointercancel=()=>{drag=null}
}
function assemblyPanel(idx){
 const area=['MIA','OPP','HLO','ADR'][idx];
 guideTabs(3,idx,['MIA','OPP','HLO','ADR']);
 if(area==='MIA'){
  sub('MIA · Mining Infrastructure Area');
  paragraph('Titik kumpul berada tepat di depan pintu masuk kantor MIA, di antara masjid dan halte bus.');
  siteFigure('MIA','Rambu di depan kantor · hlm. 8',[['Lihat rambu',.48,.5]])
 }else if(area==='OPP'){
  sub('OPP · Ore Preparation Plant');
  paragraph('Materi induksi menunjukkan titik kumpul di samping kantor OPP. Cari rambu hijau di lokasi bersama pendamping.');
  siteFigure('OPP','Samping kantor OPP · hlm. 17',[['Lihat rambu',.564,.352]]);
  action('Buka peta keselamatan OPP',()=>guidePanel(5,0))
 }else if(area==='HLO'){
  sub('HLO · Heap Leach');
  paragraph('Pada denah Bay 2, titik kumpul dan eyewash ditandai bersama di dekat akses ke pad. Safety shower memiliki penanda terpisah.');
  siteFigure('HLO','Area Bay 2 · hlm. 106',[['Titik kumpul dan eyewash',.755,.929],['Safety shower',.424,.90]]);
  action('Buka rencana lalu lintas HLO',()=>guidePanel(5,1))
 }else{
  sub('ADR · tiga titik kumpul');
  paragraph('Cari rambu hijau bernomor 27 di dekat kantor ADR, 28 di dekat pos keamanan dan 29 di dekat kantor SCM. Pilih nomor untuk memperbesar denah.');
  siteFigure('ADR','Denah ADR · hlm. 138',[['Titik 27',.273,.652],['Titik 28',.084,.858],['Titik 29',.512,.93]])
 }
 note('Foto dan denah mengacu pada materi induksi Pani. Konfirmasikan titik yang ditetapkan dan jalur evakuasi terkini dengan pendamping di lokasi.');
 action('Kontak dan radio',()=>guidePanel(4,Math.max(0,idx-1)))
}
function trafficPanel(idx){
 const area=guideAreas[idx];guideTabs(5,idx,guideAreas);
 if(idx===0){
  sub('OPP · pejalan kaki dan kendaraan');
  paragraph('Peta menunjukkan zona <b>15 km/jam</b> dan <b>20 km/jam</b>. Ikuti batas yang tertera pada rambu masing-masing zona.');
  siteFigure('OPPmap','Peta arus lalu lintas OPP · hlm. 64',[['FOB',.12,.61],['Kantor OPP',.56,.68],['Primary crusher',.845,.49],['Legenda',.83,.84]]);
  entries(['Simbol pejalan kaki dan garis putus-putus kuning menandai jalur pejalan kaki. Gunakan tempat penyeberangan yang ditetapkan. Dilarang melintas di bawah conveyor pada area bertanda larangan.','Panah kuning dan merah menunjukkan arus kendaraan umum atau truk pengangkut bijih. Garis biru putus-putus menunjukkan jalur khusus kendaraan operasional OPP.','Simbol P menandai parkir. Parkir khusus FOB hanya untuk truk. Simbol hijau menandai titik kumpul.','Pegang handrail. Jangan gunakan ponsel saat berjalan di tangga atau walkway. Jangan menyentuh peralatan.']);
  note('Materi induksi Pani · hlm. 64–68.');action('Ilustrasi jalur OPP',()=>referenceView(1))
 }else if(idx===1){
  sub('Heap Leach · Bay 2');
  paragraph('Rencana mencantumkan <b>30 km/jam</b> di jalan angkut dan <b>10 km/jam</b> saat memasuki atau keluar dari Heap Leach.');
  siteFigure('HLO','Akses Heap Leach · hlm. 106',[['Bay 2',.43,.84],['Akses pad',.695,.804],['Akses klinik',.702,.36]]);
  flag('Kolom lokasi menyebut Klinik MIA. Uraian dan label peta menyebut Klinik Pioneer. Pastikan tujuan serta rute evakuasi aktif kepada pengawas sebelum digunakan.');
  entries(['Pengguna jalan meliputi LV, DT dan ADT. Peta mencantumkan rambu arah, tanggul pemisah serta penerangan di area Heap Leach dan jalur menuju MIA.','Pengunjung wajib melengkapi General Work Permit, mendapat izin dan didampingi personel berwenang selama di area.']);
  note('TCP Rev. 0.0 · tanggal penerapan 27 Januari 2026 · hlm. 106 dan 109.')
 }else{
  sub('ADR · akses kendaraan dan personel');
  paragraph('Area terbatas. Hanya kendaraan dengan izin atau surat yang boleh masuk. Personel harus sudah mengikuti induksi dan menginformasikan rencana masuk kepada operator control room atau pengawas ADR.');
  siteFigure('ADR','Denah akses ADR · hlm. 138',[['Pos keamanan',.166,.783],['Parkir 23',.102,.531],['Gerbang 25',.16,.65],['Gerbang 26',.932,.477]]);
  entries(['Pada denah, nomor 1 adalah pos keamanan, 23 area parkir, 25 gerbang utama dan 26 gerbang kedua.','Ikuti pemeriksaan keamanan saat masuk dan keluar. Konfirmasikan nama kanal CH 18 sebelum meminta izin masuk.']);
  note('Materi induksi Pani · hlm. 135–138. Denah fasilitas ini tidak menetapkan arah lalu lintas atau batas kecepatan ADR.')
 }
 note('Gunakan rambu dan rencana lalu lintas terbaru yang berlaku di site. Peta ini untuk orientasi saat induksi.');
 action('Titik kumpul '+area,()=>guidePanel(3,idx+1));action('Kontak dan radio '+area,()=>guidePanel(4,idx))
}
quiz.push(
 ['Hujan mulai turun saat Anda mengikuti induksi online di dekat jalur truk. Apa yang Anda lakukan?',['Melanjutkan sambil berjalan mencari tempat berteduh','Menghentikan sesi dan pindah ke ruangan aman, kering, dan tenang','Tetap di tepi jalur truk sambil menutupi ponsel'],1,'Jauhi lalu lintas kendaraan dan alat berat. Lanjutkan hanya setelah berada di tempat aman yang terlindung dari hujan dan panas.'],
 ['Nilai GREATNESS mana yang menekankan tanggung jawab atas tindakan dan kinerja?',['Accountability','Growth','Respect'],0,'Accountability berarti bertanggung jawab atas tindakan dan kinerja operasional.'],
 ['Saat akan merawat alat, Anda melihat gembok isolasi milik orang lain. Apa ketentuan Golden Rule 02?',['Lepas setelah alat berhenti','Ganti gembok tersebut','Jangan melepas gembok atau danger tag milik orang lain'],2,'Aturan isolasi energi melarang pelepasan gembok atau danger tag milik orang lain.'],
 ['Di mana titik kumpul MIA pada materi induksi?',['Di kantor ADR','Di depan kantor MIA, antara masjid dan halte bus','Di Bay 2'],1,'Halaman 8 menandai titik di depan pintu masuk kantor MIA. Kenali kembali lokasinya bersama pendamping.'],
 ['Kanal mana yang ditandai Emergency untuk ERT pada materi induksi?',['CH 01','CH 16','CH 17'],0,'Materi mencantumkan CH 01 Emergency. Konfirmasikan daftar kanal terbaru sebelum kegiatan.'],
 ['Berapa batas kecepatan masuk dan keluar Heap Leach pada TCP Rev. 0.0?',['30 km/jam','20 km/jam','10 km/jam'],2,'TCP pada halaman 106 membedakan 10 km/jam saat masuk atau keluar dan 30 km/jam di jalan angkut. Ikuti rambu aktif.']
);

// Area-specific induction. Kept independent of WebGL so the reader also works offline without a GPU.
const hazardNames=['Pullwire dan Emergency Stop','APD minimum dan APD khusus','Pengunjung dan izin kerja','Longsoran dan alat berat','Bahaya sianida','Peta sebaran HCN','Respons awal paparan sianida','Pemeriksaan keamanan ADR','Bahaya bahan kimia dan SDS','Safety shower dan eyewash','Tanggap darurat'];
const hazardRefs=['68, 71–73, 78, 80 dan 172','75, 110, 168–169','18, 68, 109, 126, 128–129 dan 137','79, 82, 112–114 dan 128','114–120, 128–129','109, 125 dan 128','119–121, 123 dan 130','135–138','164–166, 170–174','83–84, 106, 119–121, 130 dan 175–178','74, 106, 130, 161–162'];
const hazardShots=['wire','opp','pad','dump','leach','hcn','hcn','gate','elute','wash',null];
const spotTopics={wire:0,hcn:5,gate:7,wash:9};
function topicsFor(c){
 let custom={pondGuard:[2,4,6,10],grade:[3,2],toPad:[3,1],irrigation:[2,4],treat:[8,4],welcome:[2,1,10],map:[2,1,10],opp:[1,2,0],dump:[3,2],pad:[2,3,5],hcn:[5,4,6],leach:[4,5,6],pump:[4,8],pond:[4,6,10],gate:[7,2,1],wash:[9,8,6],lime:[8,1,3],fob:[3,1],elute:[8,9],carbon:[7,4,8]};
 return custom[c.id]||[[],[3,1],[0,1],[4,5],[8,9],[1,10]][c[0]]
}
function hazardHub(){
 openPanel('Pani Gold Mine  /  K3','Keselamatan area');dialog.dataset.guide='true';greet('MIMMA','Pilih topik untuk mengenali bahaya dan tindakan yang perlu Anda ambil.');
 hazardNames.forEach((name,i)=>{
  if([0,3,7,10].includes(i))sub(({0:'Persiapan dan peralatan',3:'Heap Leach',7:'ADR dan reagen',10:'Keadaan darurat'})[i]);
  action('<span class="hazName"><b>'+two(i+1)+'</b>'+name+'</span>',()=>hazardPanel(i))
 });
 action('Ringkasan per area',safety);back()
}
function hazMore(label,body){info('<details class="hazMore"><summary>'+label+'</summary><p>'+body+'</p></details>')}
function hazSource(links){
 info('<details class="onlineSources"><summary>Referensi tambahan</summary>'+links.map(([txt,url])=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+txt+' ↗</a>').join('')+'</details>')
}
const hcnRef=['CDC / NIOSH · Hidrogen sianida','https://www.cdc.gov/niosh/ershdb/EmergencyResponseCard_29750038.html'];
const nacnRef=['CDC / NIOSH · Natrium sianida','https://www.cdc.gov/niosh/ershdb/emergencyresponsecard_29750036.html'];
function hazLink(i){action(hazardNames[i],()=>hazardPanel(i))}
function hazSteps(list){info('<ol class="hazSteps">'+list.map(([a,b])=>'<li><strong>'+a+'</strong><span>'+b+'</span></li>').join('')+'</ol>')}
function hazardPanel(i){
 openPanel('Keselamatan area   /   '+two(i+1)+' dari 11',hazardNames[i]);dialog.dataset.guide='true';
 if(i===0){
  paragraph('Kenali dua cara menghentikan alat saat ada bahaya langsung. Gunakan perangkat yang dapat dijangkau dari posisi aman.');
  hazSteps([['Tarik pullwire','Tali di sisi kiri dan kanan conveyor mengaktifkan sakelar penghenti motor.'],['Atau tekan Emergency Stop','Cari tombol merah di dekat motor penggerak. Jangan menjangkau melewati belt atau pelindung.'],['Menjauh dan lapor','Beri tahu operator dan pengawas. Jangan masuk ke titik jepit, mereset atau menghidupkan alat.']]);
  paragraph('<b>Motor yang berhenti masih bisa menyimpan energi.</b> Sebelum perbaikan, petugas berwenang harus melakukan isolasi energi, penguncian dan penandaan (LOTO), lalu memverifikasi bahwa energi telah dikendalikan. Pengunjung dilarang menguji alat.');
  siteFigure('Cable','Sakelar dan tali pullwire · OPP',[['Sakelar',.49,.46],['Tali merah',.78,.39]]);
  siteFigure('Button','Tombol Emergency Stop · ADR',[['Tombol merah',.49,.66]]);
  hazSource([['OSHA · Isolasi energi','https://www.osha.gov/etools/lockout-tagout/tutorial/printable-version']]);
  action('Golden Rule 02 · Isolasi energi',()=>guidePanel(2,0))
 }else if(i===1){
  paragraph('Periksa kondisi dan ukuran APD bersama pendamping sebelum masuk. Ikuti persyaratan area dan pekerjaan.');
  sub('APD minimum');
  entries(['<b>ADR</b> · Helm, kacamata keselamatan, sepatu keselamatan, celana panjang dan baju lengan panjang dengan lengan diturunkan.','<b>HLO</b> · Helm, sepatu dan kacamata keselamatan, masker debu serta seragam reflektif. Materi juga mewajibkan detektor HCN.','<b>OPP</b> · Poster kerja aman menunjukkan helm, kacamata, pelindung telinga, masker, sarung tangan, baju lengan panjang dan celana panjang. Periksa rambu APD di pintu masuk.']);
  sub('Tambahan sesuai bahaya');
  hazMore('Kebisingan dan debu','Pilih earplug atau earmuff untuk kebisingan dan pelindung pernapasan sesuai penilaian paparan. Masker debu tidak melindungi dari gas HCN.');
  hazMore('Bahan kimia dan percikan','Periksa SDS bagian 8 untuk jenis sarung tangan tahan bahan kimia, pelindung mata dan wajah, pakaian serta pelindung pernapasan yang ditetapkan. Jangan memilih sendiri jenis respirator untuk gas.');
  hazMore('Detektor HCN','Detektor memberi peringatan. Alat ini tidak menyaring udara. Konfirmasikan kesiapan alat dan respons alarm dengan petugas sebelum masuk.');
  hazSource([['CDC / NIOSH · Perlindungan pernapasan','https://www.cdc.gov/niosh/ppe/php/community-respirators-masks/types-of-respirators-and-masks.html']])
 }else if(i===2){
  sub('Visitor & Work Permit Requirements');
  hazSteps([['Sebelum berkunjung','Ikuti induksi area. Sampaikan tujuan dan rute kepada penanggung jawab. Tunggu persetujuan dan pendamping berwenang.'],['Saat berada di area','Gunakan jalur yang ditetapkan. Di OPP pegang handrail dan simpan ponsel saat berjalan. Jangan menyentuh alat atau melewati pembatas.'],['Sebelum mulai bekerja','Izin kunjungan tidak memberi wewenang bekerja. Konfirmasikan ruang lingkup, masa berlaku izin, analisis risiko pekerjaan, APD dan pengendalian dengan pengawas. Hentikan pekerjaan jika kondisi berubah.']]);
  sub('Syarat per area');
  entries(['<b>OPP</b> · Informasikan rencana masuk kepada operator control room atau pengawas dan tunggu izin.','<b>Heap Leach</b> · Lengkapi General Work Permit. Tamu wajib didampingi sepanjang kunjungan, termasuk di area yang ditandai hijau pada peta lama.','<b>ADR</b> · Induksi dan izin akses wajib. Patuhi pemeriksaan personel dan kendaraan di pos keamanan.']);
  hazLink(7);action('Kontak dan kanal per area',()=>guidePanel(4))
 }else if(i===3){
  sub('Tepi tumpukan');
  paragraph('Penumpukan bijih dan gempa dapat membuat material tidak stabil. Jika tampak retakan atau material bergerak, hentikan kegiatan, menjauh melalui jalur aman dan laporkan.');
  hazMore('Batas lereng HLO dalam materi','Halaman 112 mencantumkan jarak dari tepi sebesar 1,5 kali tinggi lereng untuk HLO. Gunakan batas yang disahkan tim geoteknik, peta bahaya terkini serta pembatas di lokasi. Jangan memakai angka ini untuk menetapkan sendiri batas aman di pit atau di pad.');
  sub('Jalur alat berat');
  entries(['Waspadai titik buta truk, radius putar ekskavator, loader dan telehandler. Hindari area mundur, bongkar dan muat.','Gunakan jalur pejalan kaki dan pakaian reflektif. Jangan mendekat tanpa komunikasi dua arah dan persetujuan operator. Jika komunikasi terputus, tetap di luar zona operasi.','Di tepi kolam ada risiko jatuh, tenggelam dan paparan larutan. Patuhi pagar, izin serta ketentuan kerja dekat air.']);
  action('Jalur dan rambu Heap Leach',()=>guidePanel(5,1))
 }else if(i===4){
  sub('Cyanide Awareness');
  paragraph('Sianida mengganggu kemampuan sel menggunakan oksigen. Di area pelindian dan reagen, waspadai larutan natrium sianida (NaCN) serta gas hidrogen sianida (HCN).');
  entries(['<b>Jalur paparan</b> · Terhirup, tertelan atau kontak dengan kulit dan mata. Bau tidak dapat diandalkan untuk mendeteksi HCN.','<b>Tanda bahaya</b> · Pusing, mual, lemas, napas cepat atau sesak, bingung hingga kehilangan kesadaran. Jangan menunggu gejala.','<b>Pencegahan</b> · Patuhi izin, pendampingan, APD dan ketentuan detektor. Jangan makan, minum atau merokok di area proses. Jangan sentuh cairan yang bocor.']);
  paragraph('<b>Alarm atau dugaan paparan</b> · Segera menjauh ke udara bersih melalui jalur aman dan panggil ERT.');
  hazLink(6);hazSource([hcnRef,nacnRef])
 }else if(i===5){
  info('<div class="archiveTag">HCN Heat Map · Arsip minggu pertama Juli 2026</div>');
  paragraph('<b>Contoh pembacaan peta.</b> Warna menunjukkan kondisi saat pemetaan. Peta ini tidak menampilkan kadar gas saat ini dan tidak memberi izin masuk.');
  siteFigure('Gas','Heap Leach · PDF hlm. 125',[['Sisi kiri',.37,.58],['Bagian tengah',.535,.64],['Sisi kanan',.68,.67]]);
  sub('Zona akses pada peta lama');
  info('<div class="gasLegend">'+[['#8ad790','Hijau','Zona dengan pembatasan lebih rendah. Tamu tetap perlu izin dan pendamping.'],['#ffcf56','Kuning','Akses terbatas dengan pendamping berwenang.'],['#f48176','Merah','Area dengan persyaratan APD khusus. Pengunjung harus tetap di luar.']].map(([c,n,t])=>'<div><b style="--dot:'+c+'">'+n+'</b><span>'+t+'</span></div>').join('')+'</div>');
  hazMore('Cara membaca skala konsentrasi','Skala gambar sumber menandai 0, 4,7, 10, 40 dan lebih dari 50 ppm (bagian per sejuta). Angka tersebut adalah penanda skala historis. Jangan menggunakannya untuk mengatur alarm atau menentukan kapan harus keluar.');
  paragraph('<b>Sebelum masuk</b> · Periksa peta terbaru serta hasil pemantauan bersama pengawas. Jika detektor berbunyi atau ada dugaan paparan, segera keluar melalui jalur aman. Jangan menunggu angka tertentu.');
  hazLink(6)
 }else if(i===6){
  sub('Cyanide First Response');
  paragraph('<b>Segera menjauh ke udara bersih melalui jalur aman.</b> Peringatkan orang lain. Jangan memasuki area terpapar untuk menolong tanpa pelatihan dan perlindungan yang sesuai.');
  showEmergency();
  hazSteps([['Minta pertolongan medis segera','Sebutkan dugaan paparan sianida, lokasi, jumlah korban dan kondisinya. Minta orang lain menghubungi ERT sambil Anda membilas. Beri tahu pendamping.'],['Jika mata atau kulit terkena percikan','Segera bilas dengan banyak air bersih di eyewash atau safety shower. Lepaskan pakaian tercemar saat aman. Teruskan pembilasan sesuai SDS produk dan arahan petugas medis.'],['Jika tertelan','Jangan memicu muntah. Jangan memberi makanan atau minuman. Segera minta pertolongan medis meski belum muncul gejala.'],['Jika ada korban tidak sadar','Jangan menyentuh bahan tercemar atau memberi napas mulut ke mulut. Ikuti arahan ERT. Penyelamatan di zona bahaya dan pemberian antidot hanya oleh petugas berwenang.']]);
  flag('Materi menyebut pembilasan minimal 15 menit (hlm. 119–121) dan 20 menit (hlm. 130). Tim medis dan K3 perlu menyelaraskan petunjuk dengan SDS terkini. Arahan tertelan di sini mengikuti CDC/NIOSH dan berbeda dari hlm. 123 serta 130.');
  hazSource([hcnRef,nacnRef]);hazLink(9);hazLink(10)
 }else if(i===7){
  sub('Security Check ADR');
  hazSteps([['Sebelum masuk','Selesaikan induksi ADR. Hubungi operator control room atau pengawas untuk meminta izin. Konfirmasikan kanal operasi CH 18 karena nama kanal pada hlm. 135 dan 137 berbeda.'],['Di pos keamanan','Ikuti pemeriksaan petugas. Kendaraan wajib memiliki izin atau surat yang berlaku. Tunggu persetujuan sebelum melintas.'],['Saat keluar','Kembali melalui jalur yang ditentukan. Ikuti pemeriksaan keluar untuk personel dan kendaraan.']]);
  siteFigure('Gate','Pos pemeriksaan ADR · hlm. 136');
  action('Pos dan gerbang pada denah ADR',()=>guidePanel(5,2));action('Kontak ADR',()=>guidePanel(4,2))
 }else if(i===8){
  sub('Chemical Hazard · ADR 3600');
  paragraph('Baca label dan cocokkan nama produk dengan lembar data keselamatan (SDS). Jika tidak cocok, label rusak atau SDS tidak tersedia, hentikan pekerjaan dan hubungi pengawas.');
  for(let [id,name,risk] of [
   ['3620','Kapur','Debu dapat melukai mata dan mengiritasi saluran napas. Pastikan jenis kapur pada label.'],
   ['3630','Natrium sianida · NaCN','Sangat beracun. Waspadai penyerapan melalui kulit dan bahaya gas HCN.'],
   ['3640','Natrium hidroksida · NaOH','Basa korosif yang dapat menyebabkan luka bakar dan kerusakan mata.'],
   ['3670','Asam sulfat · H₂SO₄','Korosif. Percikan dan kabut asam berbahaya bagi mata, kulit serta saluran napas.'],
   ['3680','Asam klorida · HCl','Korosif. Uap dapat mengiritasi saluran pernapasan.'],
   ['3690','Hidrogen peroksida · H₂O₂','Potensi oksidator dan bahaya percikan bergantung pada konsentrasi. Periksa klasifikasi produk.']
  ])hazMore(id+' · '+name,risk);
  sub('Cara membaca SDS');
  entries(['<b>1, 2 dan 3</b> · Identitas produk, klasifikasi bahaya serta komposisi. Cocokkan dengan label.','<b>4, 5 dan 6</b> · Pertolongan pertama, kebakaran dan tumpahan. Hubungi ERT. Jangan menangani kebocoran sendiri.','<b>7, 8 dan 10</b> · Penanganan, penyimpanan, pengendalian paparan, APD dan bahan yang tidak kompatibel.','<b>16</b> · Periksa tanggal revisi. Gunakan versi yang disetujui site.']);
  note('Ringkasan ini untuk pengenalan bahaya. SDS pemasok untuk tiap produk dan konsentrasi tidak terlampir di materi induksi.');
  siteFigure('SDS','Kotak dokumen berlabel MSDS · hlm. 173');
  hazSource([['OSHA · 16 bagian SDS','https://www.osha.gov/sites/default/files/publications/OSHA3514.pdf'],nacnRef]);
  hazLink(6)
 }else if(i===9){
  paragraph('Cari <b>lampu hijau</b> dan jalur bebas hambatan menuju fasilitas pembilas sebelum mulai bekerja. Lampu ini menunjukkan lokasi fasilitas, bukan status udara.');
  hazSteps([['Mata terkena percikan','Segera gunakan eyewash. Buka kelopak mata dan alirkan air bersih secara lembut. Jangan menggosok mata.'],['Kulit atau pakaian terkena percikan','Gunakan safety shower segera. Lepaskan pakaian yang terkontaminasi bila aman sambil terus membilas.'],['Panggil bantuan','Minta rekan menghubungi ERT dan membawa informasi SDS. Lanjutkan pembilasan sesuai petunjuk bahan dan tim medis.']]);
  note('Panduan umum site untuk mata pada hlm. 83 dan 175 menyebut minimal 15 menit. Untuk sianida, ada perbedaan durasi dalam materi. Ikuti SDS produk dan arahan medis.');
  hazLink(6);siteFigure('Wash','Pancuran dan pembilas mata · hlm. 176',[['Pancuran',.48,.34],['Pembilas mata',.53,.68]]);
  siteFigure('Lamp','Penanda lampu hijau · hlm. 178');action('Denah pembilas di Bay 2',()=>guidePanel(3,2))
 }else{
  showEmergency();
  paragraph('<b>Hentikan kegiatan dan menjauh dari bahaya.</b> Peringatkan orang sekitar dan hubungi ERT dari tempat aman. Jangan kembali sampai petugas menyatakan aman.');
  sub('Contoh laporan radio');
  info('<blockquote class="hazCall">“Emergency, saya [nama] di [area dan patokan]. Terjadi [kejadian]. Ada [jumlah korban] dengan kondisi [kondisi]. Kami membutuhkan [bantuan].”</blockquote>');
  hazLink(6);
  hazMore('Cedera atau kecelakaan','Hubungi pengawas dan tim P3K. Sampaikan bahaya yang masih ada. Berikan bantuan hanya jika aman dan sesuai kompetensi.');
  hazMore('Kebocoran, tumpahan atau kerusakan alat','Hindari area dan cegah orang lain mendekat dari tempat aman. Laporkan kepada pengawas dan ERT agar petugas menjalankan prosedur tanggap darurat. Jangan menyentuh bahan.');
  hazMore('Kebakaran','Beri peringatan, laporkan kepada ERT, pengawas dan Fire Warden. Evakuasi sesuai arahan petugas. Jangan mencoba memadamkan api tanpa pelatihan dan jalur keluar aman.');
  sub('Saat diperintahkan evakuasi');
  paragraph('Ikuti rute aman menuju titik kumpul yang ditunjuk. Lapor untuk pendataan, sampaikan bila ada rekan yang belum terdata dan tunggu instruksi.');
  for(let [idx,area] of ['MIA','OPP','HLO','ADR'].entries())action('Titik kumpul '+area,()=>guidePanel(3,idx));
  action('Kontak dan kanal operasi',()=>guidePanel(4))
 }
 note('PGP Safety Induction Specific Area · PDF hlm. '+hazardRefs[i]+'.');
 const sceneId=hazardShots[i];
 if(rendererReady&&sceneId)action('Lihat adegan · '+shots[sceneId][2],()=>{jump(shots[sceneId].index);resumeAfter=!reduce;dialog.close()});
 if(i<10&&i!==5)action('Berikutnya · '+hazardNames[i+1],()=>hazardPanel(i+1));
 button(section,'Semua topik keselamatan',hazardHub,'primary');action('Kembali ke materi',library)
}
quiz.push(
 ['Motor conveyor berhenti setelah pullwire ditarik. Apakah Anda boleh membersihkan roller?',['Boleh jika belt diam','Tunggu isolasi dan verifikasi oleh petugas berwenang','Boleh jika ada pendamping'],1,'Penghenti darurat tidak mengisolasi sumber energi. Jangan mendekati titik jepit.'],
 ['Di HLO, apa fungsi detektor HCN yang dibawa sesuai ketentuan area?',['Memperingatkan adanya bahaya gas','Menggantikan izin masuk','Menyaring udara yang dihirup'],0,'Detektor adalah alat peringatan. Masker debu tidak menyaring gas HCN.'],
 ['Anda memegang izin kunjungan dan diminta membantu perbaikan. Apa langkah pertama?',['Mulai jika alat terlihat berhenti','Gunakan izin kunjungan','Tunggu verifikasi izin kerja, kompetensi dan pengendalian'],2,'Kunjungan dan pekerjaan memiliki persyaratan berbeda. Konfirmasikan dengan pengawas.'],
 ['Anda melihat retakan baru di tepi tumpukan saat truk mundur. Apa tindakan Anda?',['Dekati retakan untuk mengukur','Menjauh lewat jalur aman dan lapor','Tunggu di belakang truk'],1,'Jauhi lereng tidak stabil serta titik buta alat berat dan beri tahu pengawas.'],
 ['Alarm HCN berbunyi, tetapi Anda tidak mencium bau apa pun. Apa keputusan Anda?',['Segera keluar lewat jalur aman dan lapor','Tetap bekerja selama tidak pusing','Periksa sumber gas sendiri'],0,'Penciuman tidak dapat memastikan udara aman. Jangan menunggu gejala.'],
 ['Peta HCN Juli 2026 menunjukkan warna hijau. Apa artinya untuk kunjungan hari ini?',['Bebas masuk tanpa izin','Tidak perlu membawa detektor','Periksa kondisi terkini, izin dan pendamping'],2,'Peta historis hanya menggambarkan hasil pemetaan saat itu.'],
 ['Seorang rekan tidak merespons di area yang diduga terpapar sianida. Apa tindakan pertama Anda?',['Masuk dengan masker debu','Tetap di luar zona bahaya dan segera panggil ERT','Masuk bersama rekan tanpa APD khusus'],1,'Laporkan lokasi, bahaya dan kondisi korban. Penyelamatan memerlukan petugas terlatih dengan perlindungan yang sesuai.'],
 ['Anda sudah diperiksa saat masuk ADR. Apa kewajiban saat keluar?',['Gunakan jalur resmi dan ikuti pemeriksaan keluar','Lewati pos bila tidak membawa barang','Ikuti kendaraan lain tanpa berhenti'],0,'Pemeriksaan keamanan berlaku saat masuk maupun keluar ADR.'],
 ['Bagian SDS mana yang memuat pertolongan pertama dan pengendalian paparan atau APD?',['Bagian 1 dan 2','Bagian 5 dan 6','Bagian 4 dan 8'],2,'Bagian 4 memuat pertolongan pertama. Bagian 8 menjelaskan pengendalian paparan dan APD.'],
 ['Mata terkena percikan reagen. Apa yang perlu segera dilakukan?',['Tunggu sampai terasa perih','Segera gunakan eyewash dan minta bantuan medis','Gosok mata dengan kain'],1,'Mulai pembilasan segera. Minta rekan menghubungi ERT dan ikuti petunjuk SDS serta tim medis.'],
 ['Informasi apa yang paling membantu ERT saat menerima laporan?',['Lokasi, jenis bahaya, jumlah dan kondisi korban','Nama departemen saja','Perkiraan nilai kerusakan'],0,'Sebutkan nama, lokasi dan patokan yang jelas, bahaya, korban serta bantuan yang diperlukan dari tempat aman.']
);

// Reference figures supplied by the training team, separate from the site maps.
const plantRefs=[
 ['Alur produksi','81cf','Pit → OPP → Heap Leach → ADR → Gold Room','Dari tambang, bijih diangkut ke area penerimaan. Peremukan dan pengayakan menyiapkan ukuran bijih untuk pelindian. Di ADR, logam berpindah dari larutan ke karbon, lalu kembali ke larutan pekat sebelum pengendapan dan peleburan.',[['Pit',.16,.34],['Pad',.811,.66],['ADR',.5,.68],['Doré',.52,.87]],['map','pit','road','opp','pad','carbon','bar']],
 ['Arus lalu lintas OPP','028f','Jalur orang dan kendaraan','Bedakan garis putus-putus kuning untuk pejalan kaki, garis biru untuk kendaraan operasional dan panah kuning atau merah untuk arus kendaraan. Perhatikan titik kumpul dan larangan melintas di bawah conveyor.',[['FOB',.125,.49],['Ayakan',.34,.49],['Kantor',.56,.69],['Crusher',.89,.53],['Legenda',.85,.84]],['opp','jaw','screen','fob']],
 ['Pengangkutan dan irigasi','bff2','Angkut → tumpuk → ratakan → pasang pipa','Truk menempatkan bijih sesuai urutan stacking. Dozer menghamparkan bijih. Setelah permukaan siap, tim menyambungkan pipa dan memeriksa wobbler agar larutan tersebar merata.',[['Angkut',.17,.48],['Dozer',.5,.48],['Irigasi',.83,.48]],['fob','toPad','dump','grade','irrigation','leach']],
 ['Penampang heap leach','4c06','Dari lapisan bijih ke pipa pengumpul','Satu lift adalah satu lapisan penumpukan. Larutan meresap melalui bijih, masuk ke lapisan kerikil, lalu terkumpul di pipa berlubang di atas geomembran.',[['Lapisan dasar',.19,.62],['Lift',.61,.56],['Pipa',.65,.8]],['pad','liner','grade','leach','pond']],
 ['Keselamatan kolam','9b7c','Paparan kimia dan risiko tenggelam','Jangan mendekati kolam tanpa izin. Gunakan jalur akses yang ditentukan, patuhi pagar dan rambu, serta kenakan APD yang diwajibkan. Pekerjaan dekat air memerlukan izin kerja.',[['Risiko',.16,.53],['Pembatas',.5,.6],['Mitigasi',.83,.55]],['pondGuard','hcn','wash']],
 ['Dua tahap pengolahan','429c','Persiapan bijih dan pemulihan logam','Di OPP, material yang masih terlalu besar kembali melalui sirkuit peremukan. Bijih yang lolos diteruskan ke penambahan kapur dan pemuatan. Pada tahap berikutnya, larutan dari pad membawa emas dan perak menuju ADR.',[['ROM',.17,.33],['Ayakan',.62,.33],['Kolam',.367,.67],['CIC',.595,.67],['Produk',.86,.69]],['rom','primary','secondary','screen','tertiary','lime','fob','pad','carbon','ew','bar']],
 ['Sirkulasi larutan dan karbon','f6a7','Ikuti satu jalur pada tiap langkah','Setelah pelindian, larutan dan karbon menempuh jalur berbeda. Gunakan pilihan di bawah untuk mengikuti tiap jalur di tur.',[['OPP',.47,.32],['Pad',.508,.51],['Larutan',.463,.65],['Karbon',.714,.72],['Pengolahan air',.38,.868]],['pond','ils','treat','carbon','elute','regen','ew','pour']]
];
window.__refs.forEach((src,i)=>siteArt['ref'+i]=[src]);
function refFor(c){
 return ({opp:1,fob:2,toPad:2,dump:2,grade:2,irrigation:2,leach:2,pad:3,liner:3,pondGuard:4,pond:6,ils:6,treat:6,pump:6})[c.id]??(c[0]===2?5:c[0]>=4?6:0)
}
function referenceMenu(){
 openPanel('Pani Gold Mine','Diagram dan peta','Pilih gambar untuk memperbesar detail atau membuka adegan terkait.');
 dialog.dataset.guide='true';
 plantRefs.forEach(([name],i)=>action('<span class="hazName"><b>'+two(i+1)+'</b>'+name+'</span>',()=>referenceView(i)));
 back()
}
function referenceView(i){
 const [title,,subtitle,body,points,targets]=plantRefs[i];
 openPanel('Referensi visual   /   '+two(i+1)+' dari 07',title);dialog.dataset.guide='true';
 if(i===1||i===4)note('Ilustrasi untuk induksi. Gunakan denah, rambu dan arahan petugas site yang berlaku untuk akses lapangan.');
 siteFigure('ref'+i,title,points);
 sub(subtitle);paragraph(body);
 if(i===3){
  info('<div class="strata">'+[['#925727','Bijih','Lift 10 m · lereng ±32°'],['#556572','Drainase','Kerikil 30 mm dan pipa berlubang'],['#122334','Pelapis','Geomembran HDPE'],['#874733','Tanah liat','Lapisan 20 cm'],['#78593c','Fondasi','Tanah dasar atau timbunan']].map(([col,a,b])=>'<div style="background:'+col+'"><b>'+a+'</b><span>'+b+'</span></div>').join('')+'</div>');
  note('Angka mengikuti ilustrasi kiriman. Ukuran kerikil tidak menunjukkan tebal lapisan. Model diperbesar untuk menjelaskan fungsi lapisan. Gunakan gambar teknik yang disetujui untuk pekerjaan lapangan.')
 }
 if(i===6){
  entries(['<b>PLS</b> · Pad → kolam PLS → pompa → kolom karbon (CIC). Larutan miskin logam diteruskan ke tangki BLS untuk sirkulasi kembali.','<b>ILS</b> · Larutan berkadar menengah kembali ke irigasi sel baru.','<b>Karbon</b> · Karbon bermuatan → pencucian → elusi Zadra → regenerasi → adsorpsi kembali.','<b>Logam</b> · Larutan hasil elusi → electrowinning → peleburan → doré.','<b>Air berlebih</b> · SWP → scavenger → pengolahan dan pemeriksaan mutu → ECD.']);
  note('Alur mengikuti materi induksi hlm. 143–148, 154 dan 159. Panah pada ilustrasi hanya untuk orientasi.')
 }
 if(i===1)action('Buka denah OPP dari materi induksi',()=>guidePanel(5,0));
 if(i===4){hazLink(2);hazLink(6);hazLink(10)}
 if(i===5)action('Telusuri CV001–CV006',circuit);
 sub(rendererReady?'Buka adegan 3D':'Baca penjelasan');
 for(const id of targets)action(shots[id][2],()=>{if(!rendererReady)return detail(shots[id].index);jump(shots[id].index);resumeAfter=true;dialog.close()});
 note('Ilustrasi pendukung induksi. Label dan tata letak skematis perlu dicocokkan dengan dokumen site terkini.');
 button(section,'Semua diagram dan peta',referenceMenu,'primary');action('Kembali ke materi',library)
}

if(!canvas.getContext('webgl2',{antialias:true,powerPreference:'high-performance'})){failed()}else{
try{

// All geometry uses metres. Static instances share buffers and a cached shadow pass.
const T=THREE, V=(...a)=>new T.Vector3(...a), col=c=>new T.Color(c), TAU=2*Math.PI, mix=(a,b,k)=>a+(b-a)*k,
clamp=(x,a=0,b=1)=>Math.max(a,Math.min(x,b)), smooth=t=>clamp(t)**2*(3-2*clamp(t)),
renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'}),
scene=new T.Scene(), camera=new T.PerspectiveCamera(43,1,.12,1100), noise=new T.ImprovedNoise();
let seed=4201;const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296),R=(a,b)=>mix(a,b,rnd()),N=(x,z)=>noise.noise(x,z,.73);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;renderer.shadowMap.autoUpdate=false;
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
scene.fog=new T.FogExp2(0xc8d6d6,.0068);
const sun=new T.DirectionalLight(0xffe1b2,3.35), hemi=new T.HemisphereLight(0xcbe5ff,0xbd9474,1.68);
scene.add(sun,sun.target,hemi);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.037;sun.shadow.bias=-.00016;sun.shadow.radius=2;
let lastShadow='';
function lightAt(x,z,d){
 const w=d>150?232:d>60?126:d>35?72:39,base=x<-155&&d<65?-21:0,key=[Math.round(x/20),Math.round(z/20),w,base].join();
 if(lastShadow===key)return; lastShadow=key;
 sun.target.position.set(x,base,z);sun.position.set(x+82,73+base,z+34);
 Object.assign(sun.shadow.camera,{left:-w,right:w,top:w,bottom:-w,near:.3,far:270});sun.shadow.camera.updateProjectionMatrix();renderer.shadowMap.needsUpdate=true;
}
function paint(w,h,fn){let c=document.createElement('canvas');c.width=w;c.height=h;let g=c.getContext('2d');fn(g,w,h);let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
function grit(s,amount){
 let tex=paint(256,256,(g,w,h)=>{
 let img=g.createImageData(w,h),data=img.data;
 for(let j=0,k=0;j<h;j++)for(let i=0;i<w;i++){
 let n=N(i/45,j/45)*33+N(i/15,j/15)*24+N(i/7,j/7)*24+N(i/2,j/2)*21+R(-30,30),c=clamp(199+n*amount,60,255);
 data[k++]=c;data[k++]=c;data[k++]=c;data[k++]=255}
 g.putImageData(img,0,0);
 for(let i=0;i<2000;i++){g.fillStyle=rnd()<.5?'#ffffff55':'#211d193f';g.fillRect(rnd()*w,rnd()*h,R(.7,3),R(.6,2))}
 });tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(s,s);return tex}
const gravel=grit(1,1),terrainMap=grit(48,.9),rockMap=grit(2,1.2),mats=new Map(),cube=new T.BoxGeometry(),soft=new T.RoundedBoxGeometry(1,1,1,1,.055),cylinder=new T.CylinderGeometry(1,1,1,20),rod=new T.CylinderGeometry(1,1,1,8),
stone=new T.DodecahedronGeometry(1),ball=new T.SphereGeometry(1,20,12),plate=new T.PlaneGeometry(),yAxis=V(0,1,0),
steel=0x386b66,iron=0x36434a,white=0xdcded6,gold=0xf4a81e,dark=0x202329,cement=0xb3b2a8;
function mat(c,options){if(c?.isMaterial)return c;if(options)return new T.MeshStandardMaterial({color:c,...options});if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.69,metalness:.16}));return mats.get(c)}
function mesh(geo,c,x,y,z,sx=1,sy=1,sz=1,p=scene){
 let o=new T.Mesh(geo,mat(c));o.position.set(x,y,z);o.scale.set(sx,sy,sz);p.add(o);
 o.castShadow=!o.material.transparent&&o.material.isMeshStandardMaterial===true;o.receiveShadow=true;return o}
const box=(x,y,z,w,h,d,c,p,round=false)=>mesh(round?soft:cube,c,x,y,z,w,h,d,p),
cyl=(x,y,z,r,h,c,p)=>mesh(cylinder,c,x,y,z,r,h,r,p),
group=(x,y,z,p=scene)=>{let o=new T.Group();p.add(o);o.position.set(x,y,z);return o},
beam=(a,b,r,c,p,rect=false)=>{let v=V(...a),e=V(...b),o=mesh(rect?cube:rod,c,...v.clone().lerp(e,.5).toArray(),r,v.distanceTo(e),r,p);o.quaternion.setFromUnitVectors(yAxis,e.sub(v).normalize());return o};
function pipe(points,r,c,p){points.forEach((a,i)=>{if(i)beam(points[i-1],a,r,c,p);if(i&&i<points.length-1)mesh(ball,c,...a,r,r,r,p)})}
const aoTex=paint(128,128,g=>{let grad=g.createRadialGradient(64,64,1,64,64,64);grad.addColorStop(0,'#14100ce8');grad.addColorStop(.5,'#171a1e77');grad.addColorStop(1,'#171a1e00');g.fillStyle=grad;g.fillRect(0,0,128,128)}),
aoMat=new T.MeshBasicMaterial({map:aoTex,transparent:true,depthWrite:false,opacity:.88});
function ao(x,z,w,d,y=.033,p){let a=mesh(plate,aoMat,x,y,z,w,d,1,p);a.rotation.x=-Math.PI/2;return a}
function sign(str,x,y,z,w,h,c='#173737',fg='#f6f4dd',p,ang=0){
 let tex=paint(512,Math.round(512*h/w),(g,W,H)=>{g.fillStyle=c;g.fillRect(0,0,W,H);g.fillStyle=fg;g.font='bold '+H*.66+'px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(str,W/2,H*.53,W*.92)});
 let o=mesh(plate,mat(0xffffff,{map:tex}),x,y,z,w,h,1,p);o.rotation.y=ang;return o}
// Dome with softly lit cloud layers and a warm haze near the ridges
const sky=new T.Mesh(new T.SphereGeometry(870,48,24),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 v;
 float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){vec3 d=normalize(v); float h=max(.001,d.y);
 vec3 c=mix(vec3(.88,.86,.77),vec3(.13,.42,.67),smoothstep(-.02,.49,h));
 float s=max(dot(d,normalize(vec3(.85,.38,.33))),0.);vec2 p=d.xz/(.12+h)*1.8;
 float f=.49*n(p)+.26*n(p*2.23)+.14*n(p*4.72)+.07*n(p*9.2)+.04*n(p*19.);
 c=mix(c,vec3(1.,.974,.91),smoothstep(.46,.71,f)*smoothstep(.02,.15,h)*.89);
 gl_FragColor=vec4(c+vec3(.23,.17,.11)*pow(s,6.),1.);}`
}));scene.add(sky);
const PIT=-208;
const BAGX=-241,BAGZ=-137;
const linkPts=[[-179,-137],[-156,-131],[-134,-109],[-116,-84],[-105,-55],[-104,-22],[-102,-6],[-95,0],[-88,0]];
function linkDistance(x,z){
 let d=1e5;
 for(let i=1;i<linkPts.length;i++){
 let [X,Z]=linkPts[i-1],u=linkPts[i][0]-X,v=linkPts[i][1]-Z;
 let k=clamp(((x-X)*u+(z-Z)*v)/(u*u+v*v));
 d=Math.min(d,(x-X-k*u)**2+(z-Z-k*v)**2)
 }return Math.sqrt(d)
}
function height(x,z){
 let h=country(x,z);
 if(z>-33||x>-67)return h;
 let r=Math.hypot((x-BAGX)/.76,(z-BAGZ)/.52);
 if(r<92)return -23;
 let edge=smooth((r-96)/38),roadSide=smooth((linkDistance(x,z)-8)/26);
 return mix(-1.22,h,edge*roadSide)
}
function country(x,z){
 const dist=Math.hypot(Math.max(0,Math.abs(x-20)-128),Math.max(0,Math.abs(z)-43));
 const rad=Math.hypot(x-PIT,z/.82);
 if(rad<92)return -31;
 const hill=-1.15+smooth(dist/75)*(24+N(x/70,z/66)*19+N(x/19,z/23)*8+N(x/8,z/7)*2.3+N(x/3,z/3)*1.3)+smooth((dist-80)/166)*(72+N(x/62,z/71)*48+N(x/18,z/22)*14);
 let edge=mix(-1.2,hill,smooth((rad-96)/38));
 return x<-108?mix(-1.2,edge,smooth((Math.abs(z)-9)/10)*smooth((x*-1-108)/16)+smooth((-x-240)/60)*(1-smooth((Math.abs(z)-9)/10))):hill
}
let hills=new T.PlaneGeometry(975,910,300,280);hills.rotateX(-Math.PI/2);let pos=hills.attributes.position,colors=[];
for(let i=0;i<pos.count;i++){let x=pos.getX(i),z=pos.getZ(i),h=height(x,z);if(Math.abs(x-17)<=132&&Math.abs(z)<=52)h=Math.min(h,-1.15);pos.setY(i,h);let tint=col(0x284833).lerp(col(0x91a547),clamp(.39+N(x/15,z/12)*.45+R(-.23,.23)));if(h<1)tint.lerp(col(0xab835c),clamp(1-h));colors.push(...tint.toArray())}
hills.setAttribute('color',new T.Float32BufferAttribute(colors,3));hills.computeVertexNormals();
mesh(hills,new T.MeshLambertMaterial({vertexColors:true,map:terrainMap}),0,0,0).castShadow=false;
const leaf=new T.IcosahedronGeometry(1,1),lowLeaf=new T.IcosahedronGeometry(1,0),forest=new T.InstancedMesh(leaf,new T.MeshLambertMaterial({map:gravel}),9500),dummy=new T.Object3D();
for(let i=0;i<forest.count;i++){
 let x=R(-358,250),z=R(-229,136),h=height(x,z);if(h<-.4 || (x>114&&x<155&&z<35&&z>-5)){i--;continue}
 let s=R(.9,3.8);dummy.position.set(x,h+.35*s,z);dummy.scale.set(s,s*R(.85,1.42),s);dummy.rotation.set(R(-.5,.5),rnd()*6,.23);dummy.updateMatrix();forest.setMatrixAt(i,dummy.matrix);forest.setColorAt(i,col(0x173823).lerp(col(0x84923b),clamp(rnd()**2*.65+N(x/22,z/16)*.23)))}
// Two bands of canopy detail keep the distant ridgeline inexpensive.
const farTrees=new T.InstancedMesh(lowLeaf,forest.material,forest.count);
let nearCount=0,farCount=0;
for(let i=0;i<forest.count;i++){
 forest.getMatrixAt(i,dummy.matrix);
 let m=dummy.matrix.elements,tint=new T.Color();forest.getColorAt(i,tint);
 let near=Math.abs(m[14])<74&&m[12]>-145&&m[12]<173;
 let index=near?nearCount++:farCount++,obj=near?forest:farTrees;
 obj.setMatrixAt(index,dummy.matrix);obj.setColorAt(index,tint)
}
forest.count=nearCount;farTrees.count=farCount;scene.add(forest,farTrees);
let floorTex=paint(2048,768,(g,w,h)=>{
 g.fillStyle='#b09675';g.fillRect(0,0,w,h);
 for(let i=0;i<8700;i++){g.fillStyle=rnd()<.5?'#76482c0a':'#eadfb609';g.beginPath();g.ellipse(rnd()*w,rnd()*h,rnd()*39,rnd()*11,R(-1,1),0,TAU);g.fill()}
 for(let y of [23,0,-28]){let v=(y+48)*8;g.fillStyle='#d7b48e9a';g.fillRect(0,v-43,w,86);
 for(let j=0;j<40;j++){let off=(rnd()-.5)*62;g.strokeStyle=j%3?'#573f2a13':'#fff0d819';g.lineWidth=R(.8,4);g.beginPath();for(let i=0;i<w;i+=10)g.lineTo(i,v+off+4*Math.sin(i*.012+j));g.stroke()}}
 for(let i=0;i<75000;i++){g.fillStyle=rnd()<.5?'#19171738':'#ffeed839';g.fillRect(rnd()*w,rnd()*h,rnd()*3,rnd()*2)}
});
// One closed slab. Only its +Y face carries the processing pad texture.
// Keeping the top at Y=0 also preserves equipment foundations and road markings.
const padTop=mat(0xffffff,{map:floorTex,roughness:1,bumpMap:terrainMap,bumpScale:.09});
const padSide=mat(0x956748);
const ground=new T.Mesh(new T.BoxGeometry(256,1.4,96,56,1,32),
 [padSide,padSide,padTop,padSide,padSide,padSide]);
ground.position.set(17,-.7,0);ground.receiveShadow=true;scene.add(ground);
const dynamic=[],tick=(fn)=>dynamic.push(fn);
const oreMat=mat(0x9a7150,{map:rockMap,roughness:1}),blackOre=mat(0x625647,{map:gravel,roughness:1});
function rock(x,y,z,s,c=oreMat,p){let o=mesh(stone,c,x,y,z,s,s*R(.6,1),s*R(.72,1.2),p);o.rotation.set(rnd()*3,rnd()*3,rnd()*3);return o}
function pile(x,y,z,w,h,d,c=oreMat,p){
 let geo=new T.ConeGeometry(1,1,35,10),a=geo.attributes.position;for(let i=0;i<a.count;i++){let u=a.getX(i),v=a.getZ(i);a.setY(i,a.getY(i)+.13*N(u*5,v*5))}geo.computeVertexNormals();mesh(geo,c,x,y+.47*h,z,w,h,d,p);
 for(let i=0;i<95;i++){let t=rnd()*TAU,r=rnd();rock(x+Math.cos(t)*r*w,y+h*(.95-r),z+Math.sin(t)*r*d,w*R(.018,.068),i%3?c:blackOre,p)}
}
function batch(root){
 root.updateMatrixWorld(true);const batches=new Map();
 for(let o of [...root.children]){if(!o.isMesh||o.isInstancedMesh||o.userData.move||o.material.transparent)continue;
 let k=o.geometry.id+'/'+o.material.id;
 if(root===scene)k+="/"+Math.floor(o.position.x/47);if(!batches.has(k))batches.set(k,[]);batches.get(k).push(o)}
 for(let list of batches.values()){if(list.length<3)continue;let f=list[0],obj=new T.InstancedMesh(f.geometry,f.material,list.length);obj.castShadow=f.castShadow;obj.receiveShadow=true;list.forEach((o,i)=>{obj.setMatrixAt(i,o.matrix);root.remove(o)});root.add(obj)}
}

function rail(x,y,z,w,p,c=gold){
 for(let j of [.52,1.04])box(x,y+j,z,w,.054,.054,c,p);
 let n=Math.ceil(w/1.65);for(let i=0;i<=n;i++)box(x-w/2+w*i/n,y+.53,z,.058,1.06,.058,c,p);
 box(x,y+.07,z,w,.14,.04,c,p)
}
function deck(x,y,z,w,d,p){
 box(x,y-.115,z,w,.23,d,iron,p);
 for(let a of [-1,1]){
 rail(x,y,z+a*d*.5,w,p);let side=group(x+a*w*.5,y,z,p);side.rotation.y=Math.PI/2;rail(0,0,0,d,side);batch(side)}
}
function scaffold(x,z,w,d,h,n=3){
 box(x,.12,z,w+1.4,.24,d+1.4,cement);ao(x,z,w*2,d*2,.25);
 for(let a of [-1,1])for(let b of [-1,1]){
 let u=x+a*w/2,v=z+b*d/2;
 box(u,h*.5,v,.29,h,.29,steel);box(u,.42,v,.82,.84,.82,cement);
 for(let j=0;j<n;j++){
 let y=h*j/n,k=h*(j+1)/n;if(b===1 && (x===-58||x===5))continue;
 box(x,k,v,w,.26,.25,steel);box(u,k,z,.25,.26,d,steel);
 beam([u,y+.3,v],[x,k,v],.15,steel,scene,true);beam([u,y+.3,v],[u,k,z],.15,steel,scene,true)
 }}
}
function stair(x,y,z,w,h){
 let n=Math.ceil(h/.22);
 for(let j=0;j<n;j++)box(x+w*j/n,y+h*j/n,z,Math.abs(w/n)+.05,.085,1.08,iron);
 for(let a of [-.5,.5]){let v=z+a;for(let k of [0,.55,1])beam([x,y+k,v],[x+w,y+h+k,v],k?.04:.105,k?gold:steel);
 for(let j=0;j<=4;j++)box(x+w*j/4,y+h*j/4+.5,v,.06,1,.06,gold)}
}
function shed(x,z,w,h,d,shade=0x98af9e){
 box(x,h*.5,z,w,h,d,shade);ao(x,z,w*1.65,d*1.7);
 for(let a of [-1,1]){let roof=box(x+a*w/4,h+w*.036,z,w*.52+.3,.2,d+.8,steel);roof.rotation.z=-a*.16;
 for(let i=-w/2;i<=w/2;i+=.46)box(x+i,h*.5,z+a*d/2,.065,h,.09,shade);
 for(let i=-w/2+1;i<w/2;i+=2.5)box(x+i,h*.72,z+a*(d/2+.07),1.9,h*.2,.1,0x324850)}
 box(x,h*.29,z+d/2+.05,w*.38,h*.58,.15,iron);
}
function bin(x,y,z,w,h,d,c){
 let g=new T.CylinderGeometry(.71,.28,1,4,1,true);g.rotateY(Math.PI/4);let metal=mat(c,{side:T.DoubleSide});mesh(g,metal,x,y,z,w,h,d);
 for(let a of [-1,1]){box(x,y+h/2,z+a*d/2,w+.25,.2,.2,iron);box(x+a*w/2,y+h/2,z,.2,.2,d,iron)}
}
function belt(x,y,z,X,Y,Z,id,grain=1){
 let len=Math.hypot(X-x,Z-z),l=Math.hypot(len,Y-y),g=group(x,y,z);g.rotation.order='YXZ';g.rotation.y=-Math.atan2(Z-z,X-x);g.rotation.z=Math.atan2(Y-y,len);
 box(l/2,0,0,l,.14,1.53,dark,g);box(l/2,-.63,0,l,.1,1.43,dark,g);
 for(let side of [-1,1]){let v=side*1.07;
 for(let j of [-.98,-.12])box(l/2,j,v,l,.15,.14,steel,g);
 let n=Math.ceil(l/1.15);for(let i=0;i<n;i++){
 beam([l*i/n,i%2?-.98:-.12,v],[l*(i+1)/n,i%2?-.12:-.98,v],.09,steel,g,true);
 let roll=cyl(i*l/n,-.15,0,.13,1.86,iron,g);roll.rotation.x=Math.PI/2}
 }
 box(l/2,-.19,1.52,l,.13,.95,iron,g);rail(l/2,-.1,1.99,l,g);
 for(let side of [-1,1]){
  const k=1.09*side;
  box(l/2,.61,k,l,.038,.038,0xf12410,g);
  for(let x=.25;x<l;x+=2.33)box(x,.22,k,.047,.82,.046,iron,g);
  if(!id)continue;
  const stop=group(l-.84,.17,k,g);stop.rotation.z=-g.rotation.z;
  box(0,.12,0,.096,1.34,.1,iron,stop);
  box(0,.72,.074*side,.61,.72,.18,0xb8c6c3,stop,true);
  for(const [r,h,z,c] of [[.198,.021,.175,gold],[.071,.087,.224,dark],[.123,.083,.29,0xee180d]]){
    cyl(0,.643,z*side,r,h,c,stop).rotation.x=Math.PI/2
  }
  if(side===1)sign('E-STOP',0,.977,.17,.464,.136,'#ffcf3a','#201e19',stop);
  let a=l*.62;box(a,.28,k,.107,.79,.11,iron,g);
  box(a,.61,k,.443,.39,.301,0xeb5a1f,g,true);
  cyl(a,.61,side*1.263,.086,.08,dark,g).rotation.x=Math.PI/2;
  box(a,.736,side*1.313,.042,.26,.048,gold,g)
 }
 for(let j=0;j<=1;j++){let o=cyl(j*l,-.3,0,.39,2.14,iron,g);o.rotation.x=Math.PI/2}
 for(let i=1;i<(len-1)/6;i++){let q=i*6/len,u=mix(x,X,q),v=mix(z,Z,q),h=mix(y,Y,q)-.82;
 for(let a of [-1,1]){let m=u+a*(Z-z)/len,n=v-a*(X-x)/len;box(m,h/2,n,.19,h,.19,steel);box(m,.28,n,.65,.56,.65,cement);
 beam([m,.38,n],[2*u-m,h,2*v-n],.108,steel,scene,true)}}
 if(id){
  sign(id,l*.45,.45,2.05,2.12,.64,'#f4c137','#232a2c',g);
  sign(id,l*.59,-.46,-1.16,2.12,.64,'#f4c137','#232a2c',g,Math.PI)
 }
 const pebbles=new T.InstancedMesh(stone,oreMat,Math.ceil(l*12/grain)),params=[];
 for(let i=0;i<pebbles.count;i++){let r=R(.12,.26)*grain,a=R(-.61,.61);params.push([rnd()*l,r,a,rnd()*3]);pebbles.setColorAt(i,col(0xffffff).multiplyScalar(R(.45,1.32)))}
 pebbles.frustumCulled=false;g.add(pebbles);
 tick(t=>{if(cuts[chapter]?.[0]>2&&chapter!==-1)return;params.forEach(([u,r,v,j],i)=>{dummy.position.set((u+t*2.25)%l,.065+r*.69+grain*.12*(.63-Math.abs(v)),v);dummy.scale.set(r*1.3,r*.78,r);dummy.rotation.set(j,j*2,j);dummy.updateMatrix();pebbles.setMatrixAt(i,dummy.matrix)});pebbles.instanceMatrix.needsUpdate=true});batch(g)
}
function cascade(x,y,z,dist,r,c=oreMat,p=scene,count=65){
 let flow=new T.InstancedMesh(stone,c,count);p.add(flow);flow.frustumCulled=false;
 let info=Array.from({length:count},()=>[rnd(),R(-1,1),R(-1,1),R(.46,1)]);
 tick(t=>{if(x<0&&p===scene&&cuts[chapter]?.[0]>2)return;info.forEach(([k,u,v,s],i)=>{let f=(t*Math.sqrt(4.9/dist)+k)%1;dummy.position.set(x+u*r*1.65,y-dist*f*f,z+v*r*2.4);dummy.scale.setScalar(r*s);dummy.rotation.set(k+t*2,k*9,i);dummy.updateMatrix();flow.setMatrixAt(i,dummy.matrix)});flow.instanceMatrix.needsUpdate=true});return flow
}
function truck(x,z,loaded=true){
 const g=group(x,0,z),paint=mat(0xffab16,{metalness:.28,roughness:.48}),rubber=mat(0x292827,{roughness:.92}),glass=mat(0x18333e,{metalness:.24,roughness:.19});
 const b=(x,y,z,w,h,d,c=paint,p=g)=>box(x,y,z,w,h,d,c,p,true);
 ao(0,0,14,7,.08,g);ao(0,0,10,5,.09,g);b(0,1.37,0,7.4,.83,2.85,iron);
 b(2.48,2.15,0,3.1,1.3,3.56);b(3.97,1.24,0,.38,.52,4.18);
 b(4.085,2.19,0,.16,1.35,2.67,iron);
 for(let i=0;i<10;i++)b(4.18,1.65+i*.12,0,.04,.045,2.54,0x181e20);
 b(2.75,3.03,0,3.08,.23,4.66);b(2.35,3.77,.66,1.87,1.56,2.13);
 b(2.45,3.98,.66,1.85,.97,2.21,glass);b(2.41,4.54,.66,2.12,.16,2.36);
 for(let i of [1.57,2.47,3.27])b(i,3.99,1.76,.085,1.1,.08);
 b(2.46,3.88,-1.21,1.37,1.47,1.01);cyl(1.63,4.34,-1.42,.14,1.86,iron,g);
 b(2.4,4.77,.75,.2,.33,.2,0xff6618);
 for(let a of [-1,1]){
 b(3.72,2.67,a*1.72,.84,.52,.68,iron);b(4.156,2.7,a*1.72,.06,.29,.5,0xfff9d7);
 for(let j=-1;j<=1;j++)b(4.182,1.28,a*1.42+j*.32,.025,.25,.21,dark).rotation.x=.45;
 rail(2.83,3.15,a*2.22,2.65,g);
 b(.08,1.6,a*1.6,1.75,1.51,.66);b(-2.4,2.66,a*1.87,3.15,.16,1.23);
 for(let k=0;k<5;k++)b(.5,.71+k*.48,a*2.03,.63,.08,.14,iron);
 for(let j of [.19,.81])b(j,1.85,a*2,.063,2.61,.064);
 }
 const wheels=[];
 for(let u of [-2.51,2.62])for(let side of [-1,1]){
 let p=group(u,1.18,side*1.89,g);wheels.push(p);
 let rim=(r,w,c,v=0)=>{let m=cyl(0,0,v*side,r,w,c,p);m.rotation.x=Math.PI/2};
 rim(1.14,.87,rubber);rim(1.02,.94,rubber);rim(.675,.965,0x17191b);rim(.57,1.02,paint);rim(.39,1.05,0xbb7617);rim(.25,1.13,paint);
 for(let i=0;i<28;i++){let a=i*TAU/28;box(Math.sin(a)*1.14,Math.cos(a)*1.14,0,.16,.102,.84,rubber,p).rotation.z=-a;
 if(i%2===0)rimBolt(a)}
 function rimBolt(a){let bolt=cyl(Math.sin(a)*.45,Math.cos(a)*.45,.528*side,.04,.052,iron,p);bolt.rotation.x=Math.PI/2}batch(p)
 }
 const bed=group(-3.9,2.76,0,g);
 b(2.55,.07,0,6.2,.27,4.45,paint,bed);b(5.28,1.22,0,.26,2.54,4.53,paint,bed).rotation.z=-.21;
 b(6.57,2.46,0,2.62,.16,4.6,paint,bed);
 for(let a of [-1,1]){
 let v=a*2.21;b(2.48,1.01,v,5.91,1.83,.14,paint,bed);b(2.5,1.94,v,6.04,.17,.25,paint,bed);
 for(let k=0;k<7;k++)b(-.13+k*.83,1.04,v+a*.12,.11,1.77,.18,paint,bed).rotation.z=.24;
 }
 sign('DT  07',2.23,1.07,2.44,1.65,.58,'#302d25','#fff8e1',bed);
 let cargo=group(2.55,1.8,0,bed);
 if(loaded){pile(0,0,0,2.98,.86,2.09,oreMat,cargo);b(0,-.78,0,5.15,1.68,4.21,oreMat,cargo)}
 batch(cargo);batch(bed);batch(g);
 return {g,bed,cargo,roll:d=>wheels.forEach(o=>o.rotation.z=-d/1.18)}
}
// ROM and primary jaw
box(-82,3.88,0,39,7.75,16,mat(0x967551,{map:rockMap}));box(-82,7.8,0,39,.2,16,0xb39b77);
for(let a of [-1,1])box(-82,8.24,a*7.85,39,.8,.38,cement);
pile(-88,8,-2,8,4.5,6);pile(-77,8,-4,4,2,3);
const feed=truck(-66.5,0);feed.g.position.y=7.91;feed.g.rotation.y=Math.PI;
tick(t=>{feed.bed.rotation.z=.42+.23*Math.sin(t*.51);feed.cargo.scale.y=.88-.27*Math.sin(t*.51)});
for(let j=0;j<13;j++){
 let u=-99.99+j*3;
 box(u,3.91,8.07,2.99,7.82,.23,mat(0xb6a998,{map:gravel}));box(u-1.47,3.91,8.22,.21,7.82,.29,cement);
 for(let y=1;y<8;y+=1.97)box(u,y,8.19,2.96,.036,.07,iron)
}
for(let j=0;j<29;j++)box(-63-j*1.35,8.28,8.07,.62,.46,.06,dark).rotation.z=-.37;
pile(-88,0,11,4.31,3.42,3.22);pile(-78,0,11,4.8,3.18,2.5,blackOre);
// The visible side of each machine is open for the induction cutaway.
const enamel=mat(0x257480,{metalness:.36,roughness:.39}),wear=mat(0x949d99,{metalness:.64,roughness:.42}),limeMat=mat(0xf7ebcd,{roughness:.95});
function ribbon(a,b,n,size,width,speed,p=scene,m=oreMat,lift=.06){
 let start=V(...a),end=V(...b),dir=end.clone().sub(start),side=V(-dir.z,0,dir.x).normalize(),len=dir.length();
 let flow=new T.InstancedMesh(stone,m,n);flow.frustumCulled=false;p.add(flow);
 let data=Array.from({length:n},(_,i)=>{flow.setColorAt(i,col(0xffffff).multiplyScalar(R(.62,1.2)));return [rnd(),R(.58,1.2)*size,R(-width,width),rnd()*6]});
 tick(t=>{if(cuts[chapter]?.[0]>2&&chapter!==-1)return;
 for(let i=0;i<n;i++){let [k,r,v,j]=data[i],f=(k+t*speed/len)%1;
 dummy.position.copy(start).lerp(end,f).addScaledVector(side,v);dummy.position.y+=r*.72+lift*Math.abs(Math.sin(f*19+j));
 dummy.scale.set(r*1.22,r*.82,r);dummy.rotation.set(j,j+f*4,j);dummy.updateMatrix();flow.setMatrixAt(i,dummy.matrix)}
 flow.instanceMatrix.needsUpdate=true});return flow
}
function station(x,z,w,d,h){
 for(let i of [-1,1])for(let j of [-1,1]){
  let a=x+i*w/2,b=z+j*d/2;
  box(a,.28,b,.76,.56,.76,cement);box(a,h/2,b,.21,h,.21,steel);
  if(j===-1){beam([a,.49,b],[x,h*.52,b],.135,steel,scene,true);beam([a,h*.52,b],[x,h,b],.135,steel,scene,true)}
  if(i===1)for(let y of (j===1&&x===-52.72?[]:[h*.5,h]))box(x,y,b,w,.22,.22,steel)
 }
 box(x,h,z-d*.5- .57,w+.8,.17,1.28,iron);rail(x,h+.08,z-d*.5-1.18,w+.8);ao(x,z,w*1.68,d*1.8)
}
function drum(x,y,z,r,d,c,p){let o=cyl(x,y,z,r,d,c,p);o.rotation.x=Math.PI/2;return o}
function drive(x,y,z,r,p){
 const g=group(x,y,z,p);drum(0,0,0,r,.32,enamel,g);drum(0,0,.18,r*.84,.08,iron,g);drum(0,0,.25,r*.29,.15,gold,g);
 for(let i=0;i<6;i++)box(0,0,.236,1.56*r,.07,.055,wear,g).rotation.z=i*Math.PI/6;
 batch(g);tick(t=>g.rotation.z=-t*4.6)
}
station(-58.8,0,6.8,5.8,7.42);
bin(-59.02,9.18,0,6.78,3.12,5.61,enamel);pile(-59.03,10.18,0,2.99,.81,2.53);
cascade(-62,11.18,0,.84,.278);cascade(-59,7.86,0,.72,.292);
for(let i=-2;i<=2;i++)box(-59+i*.92,9.22,2.01,.10,3.36,.13,steel).rotation.x=.49;
sign('ROM  BIN',-59,9.84,2.51,2.86,.69);
// Articulated steel pans travel on the upper strand and return beneath the feeder.
const pans=group(-60.84,6.86,0);pans.rotation.z=.042;
for(let x of [0,5.32]){drum(x,-.32,0,.36,2.7,iron,pans);drive(x,-.32,1.39,.39,pans)}
for(let z of [-1.35,1.35])box(2.66,-.32,z,5.32,.38,.15,enamel,pans);
let flights=new T.InstancedMesh(cube,wear,32);pans.add(flights);flights.frustumCulled=false;
tick(t=>{for(let i=0;i<32;i++){let d=(i/32*12.65+t*1.07)%12.65,ang=clamp((d-5.32)/1.005)*Math.PI+clamp((d-11.645)/1.005)*Math.PI;
 dummy.position.set(clamp(d,0,5.32)-clamp(d-6.325,0,5.32)+.32*Math.sin(ang),.32*(Math.cos(ang)-1),0);
 dummy.rotation.set(0,0,-ang);dummy.scale.set(.381,.144,2.57);dummy.updateMatrix();flights.setMatrixAt(i,dummy.matrix)}flights.instanceMatrix.needsUpdate=true});
ribbon([1,.1,0],[5.52,.1,0],53,.335,.84,1.07,pans);
cascade(-55.35,7.32,0,.64,.25,oreMat,scene,21);
station(-52.72,0,7.48,5.3,5.71);
let grate=group(-53.6,6.3,0);grate.rotation.z=-.123;
for(let i=-4;i<=4;i++)box(0,0,i*.309,3.94,.23,.118,wear,grate);
for(let s of [-1,1]){
 box(0,.03,s*1.48,4.03,.7,.15,enamel,grate);box(0,.396,s*1.48,4.07,.082,.17,gold,grate);
 for(let x of [-1.51,1.51]){for(let j=0;j<6;j++)cyl(x,-.4-j*.095,s*1.49,.145,.052,iron,grate);box(x,-.99,s*1.49,.58,.12,.42,steel,grate)}
}
drive(-.06,.015,1.64,.39,grate);batch(grate);
tick(t=>{grate.position.y=6.3+.039*Math.sin(31*t);grate.position.x=-53.6+.052*Math.cos(31*t)});
ribbon([-1.9,.129,0],[2.29,.129,0],24,.329,.98,1.52,grate,oreMat,.13);
bin(-53.98,4.73,0,2.46,2.01,2.63,steel);
for(let x of [-54.58,-53.95,-53.34])cascade(x,6.31,0,1.42,.106,blackOre,scene,18);
cascade(-54,3.88,0,2.1,.128);
box(-50.98,4.35,-1.44,3.7,3.25,.41,steel);
let jaw=group(-50.11,4.25,0);box(0,0,0,.61,2.89,2.48,enamel,jaw);
for(let i=-5;i<=5;i++)box(-.33,0,i*.217,.13,2.72,.095,wear,jaw);
tick(t=>jaw.rotation.z=-.29+.105*Math.sin(t*12));
box(-51.93,4.25,0,.55,2.94,2.48,iron).rotation.z=.261;
drive(-49.58,4.85,1.43,.78);cascade(-51.04,6.13,0,2.46,.308,oreMat,scene,39);cascade(-51,3.69,0,1.93,.161);
sign('PRIMARY  •  JAW',-51.7,2.85,2.79,3.16,.63);
stair(-55,0,-4.95,-6.2,3.75);stair(-61.2,3.75,-4.95,6.2,3.75);
belt(-54.95,1.6,0,-50,1.6,0,'');belt(-50,1.6,0,-36.2,10.48,0,'CV001');
cascade(-36.22,10.68,0,1.54,.162);
function sizing(x,secondStage){
 station(x,0,5.52,5.42,7.01);
 let g=group(x,8.56,0);if(secondStage)g.rotation.y=-Math.PI/2;
 for(let j of [0,1]){
  let frame=group(0,-.82*j,0,g);frame.rotation.z=-.134;
  for(let i=-12;i<=12;i++)box(i*.172,0,0,.057,.084,2.81,wear,frame);
  for(let i=-8;i<=8;i++)box(0,-.042,i*.17,4.23,.063,.037,iron,frame);
  for(let s of [-1,1]){
   box(0,.035,s*1.49,4.43,.58,.14,enamel,frame);box(0,.34,s*1.49,4.5,.062,.15,gold,frame);
   for(let i=-4;i<=4;i++)drum(i*.453,.05,1.575*s,.046,.064,wear,frame)
  }
  ribbon([-1.75,.11,0],[2.33,.11,0],j?58:75,j?.105:.181,1.21,1.66,frame,oreMat,.154);batch(frame)
 }
 drive(0,-.32,1.69,.448,g);drive(0,-.32,-1.69,.448,g);
 for(let s of [-1,1])for(let a of [-1,1])for(let j=0;j<6;j++)cyl(a*1.79,-1.16-j*.094,s*1.44,.14,.055,iron,g);
 batch(g);tick(t=>{g.position.y=8.56+Math.sin(t*33)*.046;g.position[secondStage?'z':'x']=(secondStage?0:x)+Math.cos(t*33)*.066});
 bin(x,5.67,0,4.4,2.21,4.12,steel);
 for(let a of [-1,0,1])cascade(x+a*.73,7.79,0,1.46,.092,blackOre,scene,24);
 cascade(x,4.63,0,2.82,.111);
 sign(secondStage?'30 / 19 mm':'100 / 50 mm',x,5.79,2.22,2.98,.68);
 stair(x-2.89,.18,-4.89,5.78,6.87)
}
function coneUnit(x,y,z,id,side){
 let g=group(x,y,z);if(side)g.rotation.y=-Math.PI/2;
 const rings=(top,base,h,Y,color,open=false)=>mesh(new T.CylinderGeometry(top,base,h,36,1,open),color,0,Y,0,1,1,1,g);
 rings(1.26,.91,1.03,-.705,enamel);rings(1.46,1.46,.27,-.12,iron);
 rings(1.38,1.25,.72,.29,enamel,true);rings(1.58,1.3,.61,.98,mat(iron,{side:T.DoubleSide}),true);
 let mantle=group(0,0,0,g);mesh(new T.CylinderGeometry(.24,1.1,1.48,32),wear,0,.72,0,1,1,1,mantle);
 cyl(0,1.52,0,.29,.18,gold,mantle);
 tick(t=>{mantle.rotation.x=.083*Math.cos(14*t);mantle.rotation.z=.083*Math.sin(14*t)});
 for(let i=0;i<16;i++){let a=i*TAU/16;cyl(1.36*Math.sin(a),.29,1.36*Math.cos(a),.092,.73,wear,g)}
 for(let i of [-1,1])box(i*.87,-1.24,0,.52,.34,2.61,steel,g);
 sign(id,0,-.73,1.21,1.53,.46,'#f7bf45','#182b31',g);batch(g);
 for(let i=0;i<7;i++)cascade(x+.88*Math.sin(i*.898),y+1.02,z+.88*Math.cos(i*.898),.59,.115,oreMat,scene,8);
 return g
}
sizing(-35.5,false);
cascade(-33.22,8.44,0,1.49,.144);belt(-33.42,6.85,0,-31,6.85,0,'');
station(-31,0,3.56,4.04,3.27);coneUnit(-31,4.84,0,'HP900',false);
cascade(-31,7.03,0,1.19,.154);cascade(-31,3.67,0,1.91,.115);
belt(-36.5,1.64,0,-30,1.64,0,'',.79);belt(-30,1.64,0,-14,10.6,0,'CV002',.79);
cascade(-14,10.77,0,1.92,.159);sizing(-14,true);
// Oversize leaves the second screen along the transverse conveyor.
cascade(-14,8.42,2.25,1.93,.145);
belt(-14,6.29,1.93,-14,5.69,14,'CV003',.64);
cascade(-14,5.91,14,1.58,.144);
belt(-14,4.12,14,-28,12.57,14,'CV004',.64);
cascade(-28,12.78,14,1.25,.164);
station(-28,14,5.83,7.86,8.31);
box(-28,10.48,14,4.52,2.33,6.53,enamel);
for(let i=-3;i<=3;i++)box(-30.29,10.47,14+i*.94,.14,2.38,.14,iron);
sign('SURGE BIN',-30.4,10.5,14,3.45,.76,'#153737','#f6f4dd',scene,-Math.PI/2);
for(let z of [12.35,15.65]){
 bin(-28,8.62,z,4.46,1.45,3.18,steel);
 let g=group(-28,7.38,z);box(0,0,0,2.86,.4,1.7,iron,g);
 for(let x of [-1.38,1.38])drum(x,0,0,.24,1.74,wear,g);
 cascade(-28,8, z,.48,.145,oreMat,scene,17);ribbon([-1.32,.23,0],[1.45,.23,0],18,.145,.64,1.09,g);
 ribbon([-26.55,7.63,z],[-27.76,6.09,z],25,.138,.52,2.1);
 coneUnit(-28,4.87,z,'HP900',true);
}
belt(-28,1.54,16.6,-28,1.54,11.6,'',.52);belt(-28,1.54,11.6,-28,5.51,0,'CV005',.52);
for(let z of [12.35,15.65])cascade(-28,3.66,z,1.97,.11);
cascade(-28,5.71,0,2.71,.115);
belt(-14.87,1.64,0,5,14.53,0,'CV006',.52);
cascade(5,14.73,0,1.16,.113);
// Silo and screw feeder over the fine product stream.
station(-9.8,-6,4.19,4.03,7.56);
cyl(-9.8,13.26,-6,2.03,6.35,white);
mesh(new T.CylinderGeometry(2.04,.44,2.47,32),white,-9.8,8.87,-6);
for(let y of [10.18,13.24,16.36])cyl(-9.8,y,-6,2.08,.119,enamel);
cyl(-9.8,16.96,-6,.59,1.16,steel);cyl(-9.8,17.59,-6,.71,.16,iron);
for(let j=0;j<18;j++)box(-8.26,8.04+j*.49,-4.58,.58,.052,.057,wear);
for(let x of [-8.55,-7.97])box(x,12.23,-4.58,.064,8.68,.062,iron);
sign('LIME',-9.8,12.01,-3.94,2.16,.78);
drum(-9.8,7.49,-3.21,.307,6.33,wear);drum(-9.8,7.49,-6.72,.394,.78,enamel);
for(let z of [-6.13,-4,-2,-.25])drum(-9.8,7.49,z,.37,.113,iron);
cyl(-9.8,7.06,0,.25,.78,enamel);
cascade(-9.8,6.77,0,1.59,.058,limeMat,scene,76);
ribbon([-9.8,5.24,0],[5,14.86,0],273,.052,.56,2.25,scene,limeMat,.035);
scaffold(5,0,7.7,7.38,13.3);deck(5,13.5,0,8.86,8.42);
bin(5,8.26,0,7.74,4.43,7.32,steel);box(5,11.91,0,7.74,2.95,7.3,0x65958b);
for(let j=0;j<14;j++)box(1.3+j*.566,11.91,3.69,.112,2.94,.12,steel);
sign('FINE ORE BIN',5,11.86,3.79,5.78,1.15);for(let z of [-.95,.95]){box(5,5.96,z,3.04,.34,1.69,iron);for(let x of [3.6,6.4])drum(x,5.93,z,.28,1.72,wear)}let feedStream=cascade(5,5.8,0,2.26,.17);
let loadout=truck(6.3,0);tick(t=>{
 let q=smooth(phase('fob')*1.13);loadout.cargo.scale.y=.13+.87*q;loadout.cargo.position.y=1.82*loadout.cargo.scale.y;
 feedStream.position.y=.18*q;feedStream.visible=q<.99
});
for(let i of [-91,-60,-21,22,62,100])shed(i,-33,R(13,20),R(4.6,6.3),10);
for(let i=0;i<4;i++)pile(-52+i*10,0,-17,6,3.7,5,i%2?oreMat:blackOre);
for(let i=0;i<10;i++){
 let x=-84+i*19,z=-22;
 cyl(x,7.88,z,.109,15.75,iron);box(x,14.66,z,.21,.16,2,iron);
 for(let v of [-.87,0,.87]){cyl(x,14.85,z+v,.12,.39,white);
 if(i<9)for(let j=0;j<8;j++){let f=q=>15-1.21*Math.sin(q*Math.PI/8);beam([x+j*19/8,f(j),z+v],[x+(j+1)*19/8,f(j+1),z+v],.021,iron)}}
}
const haul=truck(-42,23);
let shadow=ao(-1.64,-.73,15,7,.06,haul.g);shadow.rotation.z=.12;
let dustMat=new T.MeshBasicMaterial({map:paint(128,128,g=>{let a=g.createRadialGradient(64,64,0,64,64,63);a.addColorStop(0,'#f3d1a344');a.addColorStop(1,'#e1c49f00');g.fillStyle=a;g.fillRect(0,0,128,128)}),transparent:true,depthWrite:false});
for(let i=0;i<16;i++){let o=mesh(plate,dustMat,0,0,0,1,1,1,haul.g);tick(t=>{let f=(t*.43+i/16)%1;o.position.set(-3-f*10,.64+f*1.37,Math.sin(i*21)*1.7);o.scale.setScalar(1+Math.sin(f*3.14)*5);o.quaternion.copy(camera.quaternion)})}
tick(t=>{haul.g.visible=phase('jaw')<.98;let d=cuts[chapter]?.guide?(t*1.52+12):(t-shots.opp.start)*1.7+65;haul.g.position.x=-104+d;haul.roll(d)});
for(let i=0;i<32;i++){let x=-102+i*6.5;if(x>-34&&x<-9)continue;box(x,.56,13,.114,1.12,.14,white);box(x,.91,13,.13,.24,.15,0xe97725)}
for(let i=0;i<680;i++){
 let x=R(-95,113),z=R(25.4,44);if(x>18&&x<71)continue;
 let r=R(.04,.36);rock(x,.01,z,r,i%3?oreMat:blackOre)
}

// The benches and the ramp share a radial profile so that the wheels follow the road surface.
const pit=group(PIT,0,0),bottom=-24,pitScale=.82;
function rim(a){return 1+.036*Math.sin(a*3+.44)+.027*Math.sin(a*5+1.8)+.014*Math.cos(9*a)}
function bedLevel(r){
 const u=clamp((r-22)/10,0,6);
 return bottom+5*(Math.floor(u)+smooth((u%1-.58)/.42))
}
function climb(u){return bottom+30*clamp((u-.03)/.93)}
function road(u,side=0){
 let a=u*TAU,r=(22+62*u+side)*rim(a);
 return V(r*Math.cos(a),climb(u)+.13,pitScale*r*Math.sin(a))
}
function surface(a,r){
 const u=a/TAU,x=r*rim(a)*Math.cos(a),z=r*rim(a)*Math.sin(a)*pitScale;
 let d=Math.abs(r-(22+62*u)),h=bedLevel(r);
 let groove=smooth((d-5)/3.35);
 h=mix(climb(u),h,groove);
 let gritLevel=smooth((r-17)/5)*groove*(1-smooth((r-84)/6));
 h+=gritLevel*(N(x*.29,z*.29)*.57+N(x*.76,z*.76)*.27);
 h=mix(h,-1.56,smooth((r-88)/13));
 return [x,h,z]
}
function gridGeom(n,m,point,shade,uv){
 let xyz=[],color=[],index=[],st=[];
 for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
  const u=i/n,v=j/m,k=i*(m+1)+j,p=point(u,v);
  xyz.push(...p);color.push(...shade(u,v,...p).toArray());st.push(...uv(u,v,...p));
  if(i<n&&j<m)index.push(k,k+m+1,k+1,k+1,k+m+1,k+m+2)
 }
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setAttribute('color',new T.Float32BufferAttribute(color,3));g.setAttribute('uv',new T.Float32BufferAttribute(st,2));g.setIndex(index);g.computeVertexNormals();return g
}
const strata=[0x846049,0x9f7959,0xad7c53,0x99745f,0xb18b6a,0xa87551,0xab8055];
let rocky=gridGeom(308,205,(u,v)=>surface(u*TAU,v*102),(u,v,x,y,z)=>{
 let r=v*102,k=clamp(Math.floor((y+25)/5),0,6),face=r>22&&r<82&&((r-22)%10)>5.7;
 let c=col(strata[k]).multiplyScalar((face?.71:1.13)+N(.22*x,.22*z)*.26+.085*Math.sin(y*4.51+.21*z)+R(-.08,.08));
 if(r<20)c.lerp(col(0x796253),.42);
 return c
},(u,v,x,y,z)=>[x/11+y/14,z/10+y/12]);
const quarry=mesh(rocky,mat(0xffffff,{map:gravel,vertexColors:true,side:T.DoubleSide,roughness:.97,bumpMap:gravel,bumpScale:.21}),0,0,0,1,1,1,pit);
const haulTex=paint(256,512,(g,w,h)=>{
 g.fillStyle='#bda080';g.fillRect(0,0,w,h);
 for(let i=0;i<10800;i++){g.fillStyle=rnd()>.6?'#faefdc26':'#3720151f';g.fillRect(rnd()*w,rnd()*h,R(.5,2.3),R(.5,4))}
 for(let x of [28,88,163,223])for(let i=0;i<16;i++){g.fillStyle='#543d2c0d';g.fillRect(x+R(-12,12),0,R(1,5),h)}
});
haulTex.wrapS=haulTex.wrapT=T.RepeatWrapping;
let roadG=gridGeom(340,8,(u,v)=>road(u,v*9.5-4.75).toArray(),(u,v)=>col(0xffffff).multiplyScalar(.96-.26*(Math.abs(v-.5)*2)**4), (u,v)=>[v,21*u]);
mesh(roadG,mat(0xffffff,{map:haulTex,vertexColors:true,side:T.DoubleSide}),0,0,0,1,1,1,pit);
for(let i=0;i<365;i++){
 let p=road(i/365,5.08);rock(...p.toArray(),R(.49,.88),oreMat,pit);
 if(i%8===0){cyl(p.x,p.y+.66,p.z,.078,1.36,white,pit);cyl(p.x,p.y+1.22,p.z,.084,.22,0xf47720,pit)}
}
for(let j=0;j<1650;j++){
 let a=rnd()*TAU,r=23+10*Math.floor(rnd()*6)+R(.6,5.24);
 if(Math.abs(r-(22+62*a/TAU))<6)continue;
 let [x,y,z]=surface(a,r);rock(x,y,z,R(.16,.83),j%4?oreMat:blackOre,pit)
}
// Spur to the ROM pad and its embankment
let exit=road(1),exitCurve=new T.CatmullRomCurve3([road(.976),road(.993),exit,V(87,6.26,5.5),V(93,6.72,5.34),V(101,7.59,1),V(107,7.93,0),V(118,7.93,0)]);
let continuation=gridGeom(72,8,(u,v)=>{
 let p=exitCurve.getPointAt(u),d=exitCurve.getTangentAt(u);p.addScaledVector(V(d.z,0,-d.x).normalize(),(v-.5)*10);p.y+=.07;return p.toArray()
},()=>col(0xffffff),(u,v)=>[v,u*3]);
let spur=mesh(continuation,mat(0xffffff,{map:haulTex,side:T.DoubleSide}),0,0,0,1,1,1,pit);
for(let i=0;i<=37;i++){let q=i/37,v=exitCurve.getPointAt(q);if(v.x<85||v.x>107)continue;
 let o=box(v.x,v.y-5.08,v.z,2.64,10,10.3,0x886246,pit),dir=exitCurve.getTangentAt(q);o.rotation.y=-Math.atan2(dir.z,dir.x)}

let floorGroup=group(-2,bottom,0,pit);
pile(.2,0,-9.65,6.9,4.23,5.7,blackOre,floorGroup);pile(-5.9,0,-7.72,5.6,3.58,5.48,oreMat,floorGroup);
for(let j=0;j<185;j++){let x=R(-9,6),z=R(-10,-4.58);rock(x,.01,z,R(.12,.63),j%3?blackOre:oreMat,floorGroup)}
const miner=group(0,0,0,floorGroup),excavator=group(0,1.41,0,miner),ochre=mat(0xf1a320,{metalness:.28,roughness:.47}),glassMine=mat(0x234252,{metalness:.37,roughness:.18});
ao(0,0,10,6,.06,miner);
for(let side of [-1,1]){
 let z=1.47*side;
 box(0,.71,z,5.3,1.25,.89,dark,miner,true);
 for(let j=-3;j<=3;j++){
 let a=cyl(j*.75,.72,z,.49,1.02,iron,miner);a.rotation.x=Math.PI/2;
 cyl(j*.75,.72,z+side*.51,.24,.11,0x64605a,miner).rotation.x=Math.PI/2
 }
 for(let j=-10;j<=10;j++)for(let y of [.082,1.35])box(j*.259,y,z,.2,.126,1.13,0x524f47,miner);
}
cyl(0,1.45,0,1.57,.54,iron,miner);
box(-.66,.57,0,5.62,.85,4.21,ochre,excavator,true);
box(-2.02,1.39,0,3.18,1.43,4.09,ochre,excavator,true);
for(let i=0;i<10;i++)box(-2.97+.176*i,1.45,2.066,.095,.76,.061,iron,excavator);
cyl(-2.08,2.49,-.9,.17,1.58,iron,excavator);
box(.59,1.92,1.27,2.18,2.63,1.65,ochre,excavator,true);
box(.63,2.29,1.27,2.23,1.49,1.71,glassMine,excavator,true);
for(let z of [.42,2.12])for(let x of [-.39,.39,1.66])box(x,2.29,z,.091,1.76,.072,iron,excavator);
box(.56,3.16,1.26,2.53,.2,1.92,ochre,excavator,true);
sign('EX  04',-.031,.61,2.12,1.52,.48,'#322d22','#faefdf',excavator);
const boom=group(.79,1.14,-.35,excavator),stick=group(6,0,0,boom),bucket=group(4.2,0,0,stick);
function profile(points,thick,c,p){
 let shape=new T.Shape();points.forEach(([x,y],i)=>i?shape.lineTo(x,y):shape.moveTo(x,y));shape.closePath();
 let geo=new T.ExtrudeGeometry(shape,{depth:thick,bevelEnabled:true,bevelSegments:2,bevelSize:.045,bevelThickness:.04});return mesh(geo,c,0,0,-thick/2,1,1,1,p)
}
profile([[-.25,-.36],[2.3,.29],[6.06,-.23],[6.31,.19],[2.35,1.35],[-.32,.44]],.64,ochre,boom);
profile([[-.8,.55],[.45,.44],[4.35,.18],[4.42,-.15],[1.05,-.45],[-.68,-.34]],.58,ochre,stick);
for(let [p,x] of [[boom,0],[stick,0],[bucket,0]]){cyl(x,0,0,.31,1.02,iron,p).rotation.x=Math.PI/2;cyl(x,0,0,.15,1.11,cement,p).rotation.x=Math.PI/2}
let shell=[[0,.13],[.68,.02],[1.04,-.65],[.84,-1.33],[-.82,-1.32],[.04,-.86]];
for(let side of [-1,1])profile(shell,.086,iron,bucket).position.z=side*.95;
profile([[.01,.17],[.72,.03],[1.12,-.66],[.9,-1.42],[-.82,-1.42],[-.76,-1.26],[.73,-1.22],[.92,-.65],[.57,-.11],[0,-.04]],1.97,iron,bucket);
for(let i=-2;i<=2;i++)box(-.92,-1.32,i*.415,.58,.17,.19,cement,bucket,true);
let inBucket=group(.1,-1.1,0,bucket);
for(let i=0;i<57;i++)rock(R(-.64,.61),R(0,.36),R(-.75,.75),R(.115,.29),i%3?blackOre:oreMat,inBucket);
function piston(parent,start,end){
 let shell=cyl(0,0,0,.153,1,ochre,parent),rodMesh=cyl(0,0,0,.093,1,white,parent);
 return ()=>{let a=V(...start),b=end(),d=b.clone().sub(a);
 for(let [m,t,l] of [[shell,.29,.58],[rodMesh,.79,.42]]){
 m.position.copy(a).addScaledVector(d,t);m.scale.y=l*d.length();m.quaternion.setFromUnitVectors(yAxis,d.clone().normalize())}}
}
// Flexible return hoses follow the boom and the pivot axes.
for(let s of [-1,1]){
 pipe([[.02,.45,s*.36],[2.22,1.43,s*.36],[5.7,.38,s*.36],[6,.18,s*.36]],.043,dark,boom);
 pipe([[-.61,.45,s*.33],[1.05,.53,s*.33],[3.42,.37,s*.33]],.041,dark,stick)
}
let rams=[];
for(let s of [-1,1])rams.push(piston(excavator,[1.52,.76,-.35+s*.51],()=>V(2.54,.52,s*.51).applyQuaternion(boom.quaternion).add(boom.position)));
rams.push(piston(boom,[2.04,1.52,0],()=>V(-.76,.36,0).applyQuaternion(stick.quaternion).add(stick.position)));
rams.push(piston(stick,[.9,.56,0],()=>V(.57,.05,0).applyQuaternion(bucket.quaternion).add(bucket.position)));
batch(miner);batch(excavator);batch(bucket);batch(inBucket);batch(floorGroup);
const carrier=truck(0,0);floorGroup.add(carrier.g);carrier.g.position.set(8.43,0,-1.71);carrier.g.rotation.y=Math.PI/2;
let fall=cascade(8.19,5.6,-.32,1.93,.251,blackOre,floorGroup,99);
function dig(q){
 let lift=smooth((q-.06)/.27),swing=smooth((q-.27)/.33),release=smooth((q-.59)/.125),back=smooth((q-.82)/.18);
 excavator.rotation.y=(1-swing)*1.57+back*.64;
 let X=7.71+.25*swing-.79*Math.sin(Math.PI*lift),Y=2.38+4.64*lift-.42*release+.38*back;
 let x=X-.79,y=Y-2.55,a=Math.acos(clamp((x*x+y*y-36-17.64)/50.4,-1,1));
 let b=Math.atan2(y,x)+Math.atan2(4.2*Math.sin(a),6+4.2*Math.cos(a));
 boom.rotation.z=b;stick.rotation.z=-a;
 bucket.rotation.z=-b+a-.57*lift+1.54*release-.64*back;
 inBucket.visible=q<.703;fall.visible=q>.66&&q<.81;
 carrier.cargo.scale.y=.34+.65*smooth((q-.65)/.16);carrier.cargo.position.y=1.8*carrier.cargo.scale.y;
 for(let f of rams)f()
}
let rampTruck=truck(0,0),second=truck(0,0);
pit.add(rampTruck.g,second.g);
function onRoad(unit,u){
 let p=road(u,-.48),dir=road(u+.001,-.48).sub(road(u-.001,-.48)).normalize();
 unit.g.position.copy(p);unit.g.rotation.order='YXZ';unit.g.rotation.y=-Math.atan2(dir.z,dir.x);unit.g.rotation.z=Math.asin(dir.y);
 unit.roll(Math.PI*2*(22*u+31*u*u))
}
for(let unit of [rampTruck,second]){
 let contact=ao(-1.44,-.67,14,6.7,.18,unit.g);
 contact.rotation.z=.083;unit.g.traverse(o=>o.castShadow=false)
}
batch(pit);
// A separate, shallower cut and outbound road for Baganite.
const bag=group(BAGX,0,BAGZ);
function bagRoad(u,w=0){
 let a=TAU*(u-1),r=21+59*u+w;
 return V(.76*r*rim(a)*Math.cos(a),-13.8+20*clamp(u/.992),.52*r*rim(a)*Math.sin(a))
}
const bagRock=gridGeom(206,137,(u,v)=>{
 let r=v*102,a=(u-1)*TAU,k=clamp((r-20)/15,0,4),h=-14+5*(Math.floor(k)+smooth((k%1-.53)/.47));
 let x=r*rim(a)*.76*Math.cos(a),z=r*rim(a)*.52*Math.sin(a);
 let g=smooth((Math.abs(r-21-59*u)-6.6)/3.64);
 h=mix(bagRoad(u).y-.18,h+.73*N(x*.28,z*.27)*smooth((r-15)/8),g);
 return [x,mix(h,-1.87,smooth((r-87)/15)),z]
},(u,v,x,y,z)=>col(y<-12?0x976746:0xba8156).multiplyScalar(.99+N(x*.22,z*.22)*.26+.13*Math.sin(y*4.52)+R(-.09,.09)),(u,v,x,y,z)=>[x/9+y/11,z/9]);
mesh(bagRock,quarry.material,0,0,0,1,1,1,bag);
const bagTrack=gridGeom(207,6,(u,v)=>bagRoad(u,12.6*(v-.5)).toArray(),()=>col(0xffffff),(u,v)=>[v,14*u]);
mesh(bagTrack,spur.material,0,0,0,1,1,1,bag);
for(let j=0;j<202;j++){let p=bagRoad(j/209,6.72);rock(...p.toArray(),R(.32,.59),oreMat,bag)}
pile(-6,-14,-3.7,5.84,3.24,4.32,oreMat,bag);pile(2,-14,-4.72,4.12,3,3.14,blackOre,bag);
const bagEnd=bagRoad(1),haulLine=new T.CatmullRomCurve3([bagRoad(.993),bagEnd,V(66,6.2,6.8),V(75,6.25,7.5),...linkPts.slice(1).map(([x,z],i)=>V(x-BAGX,6.28+Math.min(i/6,1)*1.68,z-BAGZ))]);
function spurPoint(u,s,y=0){
 let p=haulLine.getPointAt(u),d=haulLine.getTangentAt(u);
 p.addScaledVector(V(d.z,0,-d.x).normalize(),s);p.y+=y;return p.toArray()
}
mesh(gridGeom(172,6,(u,v)=>spurPoint(u,(v-.5)*9,.083),()=>col(0xffffff),(u,v)=>[v,25*u]),spur.material,0,0,0,1,1,1,bag);
for(let s of [-1,1]){
 let fill=gridGeom(172,3,(u,v)=>spurPoint(u,s*(4.46+v*4.1),.06-v*11),()=>col(0xb78760),(u,v)=>[u*20,v]);
 mesh(fill,quarry.material,0,0,0,1,1,1,bag);
 for(let j=1;j<47;j++){let [x,y,z]=spurPoint(j/47,4.39*s);cyl(x,y+.51,z,.074,1.12,white,bag);cyl(x,y+1,z,.08,.25,gold,bag)}
}
const bagTruck=truck(0,0),linkTruck=truck(0,0);
bag.add(bagTruck.g,linkTruck.g);batch(bag);
function travel(unit,path,q,dist){
 let d=path(q+.0005).sub(path(q-.0005)).normalize();
 unit.g.position.copy(path(q));unit.g.rotation.order='YXZ';unit.g.rotation.y=-Math.atan2(d.z,d.x);unit.g.rotation.z=Math.asin(d.y);unit.roll(dist*q)
}
tick(t=>{
 bag.visible=chapter>=0&&cuts[chapter][0]<=1;
 if(!bag.visible)return;
 t=(cuts[chapter].guide||cuts[chapter].id==="welcome")?t*.5:Math.max(0,t-shots.map.start);
 travel(bagTruck,bagRoad,.55+.27*phase('baganite')+.002*Math.min(30,t),206);
 travel(linkTruck,u=>haulLine.getPointAt(u),.257+Math.min(50,t)*.011,haulLine.getLength())
});

// Heap, exposed layers and irrigation. The front face represents a cutaway.
const hdpe=mat(0x252c33,{roughness:.54}),aqua=0x0c747a,water=mat(0x297b79,{roughness:.23,metalness:.26}),bright=new T.MeshBasicMaterial({color:0x7eeefa});
function bench(x,y,z,w,h,d,c,slope){
 let geo=new T.BoxGeometry(1,1,1,16,2,12),a=geo.attributes.position;
 for(let i=0;i<a.count;i++){let q=a.getY(i)+.5;a.setX(i,a.getX(i)*(w-slope*2*q));a.setZ(i,a.getZ(i)*(d-slope*q)-slope*q/2)}
 geo.computeVertexNormals();mesh(geo,c,x,y+h/2,z,1,h,1)
}
bench(43,0,-11,48,.65,28,hdpe,.4);bench(43,.65,-11.1,47,.6,28,blackOre,.2);
const oreFace=mat(0xb88b61,{map:grit(5,1.2),roughness:1});
bench(43,1.25,-11.19,46,6.55,28,oreFace,5.5);
for(let i=0;i<760;i++){let y=R(1.3,7.8),w=23-(y-1.2)*.83;rock(R(43-w,43+w),y,2.76,R(.05,.26),i%5?oreMat:blackOre)}
box(49,7.814,-9,21,.05,21,mat(0x624d3a,{map:grit(4,1.4)}));
let dumper=truck(32,-9);dumper.g.position.y=7.8;const stacked=group(28,7.8,-9);pile(0,0,0,3.7,2.6,3.56,oreMat,stacked);batch(stacked);
let dumpFlow=cascade(27.65,10.42,-9,1.72,.24);
tick(t=>{let u=phase('dump');dumper.bed.rotation.z=.05+.64*smooth(u*1.62)-.58*smooth((u-.74)*4);dumper.cargo.scale.y=1-.98*smooth((u-.21)*2);dumper.cargo.position.y=1.8*dumper.cargo.scale.y;dumpFlow.visible=u>.18&&u<.74});
pipe([[39,8,1.1],[60,8,1.1],[66,.94,1.1],[73,.94,1.1],[73,.94,10]],.19,hdpe);
let drops=new T.InstancedMesh(rod,bright,8*4*32);scene.add(drops);drops.frustumCulled=false;
let dropsInfo=[],sprinklerLines=[];
for(let j=0;j<8;j++){
 let branch=group(0,0,0);sprinklerLines.push(branch);let x=39.6+j*2.77;beam([x,7.94,-19],[x,7.94,1.1],.095,hdpe,branch);
 for(let z of [-17,-12,-7,-2]){
 cyl(x,8.43,z,.049,1.1,iron,branch);cyl(x,9,z,.105,.18,aqua,branch);cyl(x,9.11,z,.13,.05,gold,branch);
 for(let k=0;k<32;k++)dropsInfo.push([x,z,k/32,rnd(),R(1.52,2.71)])
 }batch(branch)}
tick(t=>{dropsInfo.forEach(([x,z,phase,angle,r],i)=>{
 let f=(t*1.19+phase)%1,a=angle*TAU+t*1.7;dummy.position.set(x+Math.cos(a)*f*r,9.12+2.31*f-3.57*f*f,z+Math.sin(a)*f*r);dummy.scale.set(.012,.128,.012);dummy.quaternion.setFromUnitVectors(yAxis,V(r*Math.cos(a),2.31-7.14*f,r*Math.sin(a)).normalize());dummy.updateMatrix();drops.setMatrixAt(i,dummy.matrix)});drops.instanceMatrix.needsUpdate=true});
function tracer(points,n,r,c=bright,period=4){
 let path=new T.CurvePath();for(let j=1;j<points.length;j++)path.add(new T.LineCurve3(V(...points[j-1]),V(...points[j])));
 let part=new T.InstancedMesh(ball,c,n);part.frustumCulled=false;scene.add(part);
 tick(t=>{for(let j=0;j<n;j++){dummy.position.copy(path.getPoint((j/n+t/period)%1));dummy.scale.setScalar(r);dummy.rotation.set(0,0,0);dummy.updateMatrix();part.setMatrixAt(j,dummy.matrix)}part.instanceMatrix.needsUpdate=true});return part
}
let seeps=[];
for(let i=0;i<10;i++){let x=39.7+2*i;seeps.push(tracer([[x,7.7,3.12],[x+.5,6.1,3.12],[x-.36,4.6,3.12],[x+.42,3,3.12],[x,1.02,3.12]],5,.078,bright,4.2))}
let line=[[39,1,3.26],[55,1,3.26],[55,1,8.35],[55,2.67,8.35],[55,2.67,11.6]];
pipe(line,.27,hdpe);tracer(line,14,.29);
for(let x=27;x<=60;x+=2)beam([x,.99,2.95],[x,.99,3.3],.145,iron);
function pond(x,z,w,d,id){
 box(x,.37,z,w+2,.71,d+2,hdpe);box(x,.70,z,w,.13,d,water);
 for(let a of [-1,1]){box(x,.91,z+a*(d/2+.25),w+1.8,.62,.96,hdpe).rotation.x=a*.5;box(x+a*(w/2+.26),.91,z,.96,.62,d,hdpe).rotation.z=-a*.5;
 for(let j=0;j<w;j+=.92)box(x-w/2+j,1.064,z+a*(d/2+.45),.031,.46,1.04,iron).rotation.x=a*.5}
 for(let a of [-1,1])box(x+a*1.5,1.32,z+d/2+1.14,.13,2.62,.13,iron);
 sign(id,x,2.32,z+d/2+1.25,3.87,1.16)
}
pond(49,19,21,16,'PLS  POND');pond(28,21,12,12,'ILS  POND');
let waveGeo=new T.PlaneGeometry(20.95,15.95,95,72);waveGeo.rotateX(-Math.PI/2);
let wv=mesh(waveGeo,water,49,.84,19);wv.castShadow=false;
tick(t=>{let a=waveGeo.attributes.position;for(let i=0;i<a.count;i++)a.setY(i,.022*Math.sin(a.getX(i)*4+t*2+a.getZ(i)*1.3)+.016*Math.cos(a.getZ(i)*6-t*3+a.getX(i)));a.needsUpdate=true;waveGeo.computeVertexNormals()});
cascade(55,2.72,11.6,1.91,.119,bright);
for(let k=0;k<5;k++){
 let o=mesh(new T.TorusGeometry(1,.015,4,40),0x93c9bf,55,.91,11.6);o.rotation.x=Math.PI/2;o.userData.move=true;
 tick(t=>o.scale.setScalar(.24+(t*.83+k*.23)%1.15))
}
for(let x=64;x<69;x+=2){box(x,.28,16,1.66,.56,3.7,cement);cyl(x,.99,16,.55,2.2,steel).rotation.x=Math.PI/2;cyl(x,.99,17.13,.38,.21,iron).rotation.x=Math.PI/2}
let inlet=[[58,.93,15],[58,1.41,15],[64,1.41,15],[64,1.41,13],[72,1.41,13],[72,7.61,13],[77,7.61,13],[77,6.87,13]];
pipe(inlet,.26,aqua);tracer(inlet,11,.279,bright,6);
// ADR
const brushed=mat(0xc0ced0,{metalness:.43,roughness:.38}),lines=0x89a39e;
function vessel(x,z,r,h,id,c=brushed){
 cyl(x,.31,z,r+.41,.49,cement);ao(x,z,6*r,5*r);
 cyl(x,h*.5+.42,z,r,h,c);mesh(ball,c,x,h+.38,z,r,r*.42,r);
 for(let y of [.48,1.04,h*.52,h-.18,h+.36])cyl(x,y,z,r+.043,.091,iron);
 cyl(x,h+.97,z,r*.26,.39,steel);cyl(x,h+1.16,z,r*.3,.14,iron);
 sign(id,x,h*.61,z+r+.012,r*1.24,r*.51,'#1b3939');
 for(let a of [-1,1])pipe([[x+a*r*.76,.63,z+r*.77],[x+a*r*.76,h+.42,z+r*.77],[x+a*r*.43,h+.42,z]],.061,lines)
}
box(87,.075,13,27,.15,11,cement);
for(let i=0;i<6;i++){
 let x=77+i*3.86;vessel(x,13,1.43,5.87,'CIC  0'+(i+1));
 if(i<5)pipe([[x+1.22,1.04,13],[x+1.97,1.04,13],[x+1.97,7.38,13],[x+3.86,7.38,13],[x+3.86,6.68,13]],.145,steel);
 box(x,2.7,10.8,.23,5.41,.25,steel);
 for(let k=0;k<4;k++)beam([x-1.92,1.1+k*.42,10],[x+2,1.1+k*.42,10],.13,k%2?iron:aqua);
 for(let j=0;j<3;j++){cyl(x+1.8,1.63+j*1.88,13,.31,.12,white);cyl(x+1.8,1.72+j*1.88,13,.33,.09,iron)}
}
deck(86.55,5.62,10.65,23.4,1.73);stair(98,.15,9.7,-6,5.47);
vessel(101,12,1.96,6.25,'WASH',steel);vessel(107,12,1.66,10.35,'ELUTION');vessel(112,12,1.33,5.76,'BLS',steel);
for(let i=0;i<4;i++){let x=102.5+i*.65;pipe([[x,1,16],[x,4.82,16],[x,4.82,12],[x,8.8+i*.44,12],[107,8.8+i*.44,12]],.11,i%2?iron:steel)}
pipe([[101,7,12],[101,11.95,12],[107,11.95,12],[107,11.16,12]],.2,iron);
pipe([[107,2.2,12],[109,2.2,12],[109,2.2,7],[119,2.2,7],[119,2.2,13]],.18,steel);
for(let j=0;j<2;j++){let z=3+j*2.8;beam([76,5.2,z],[115,5.2,z],.26,j?steel:iron);
 for(let x=77;x<=114;x+=6){box(x,2.45,z,.17,4.9,.17,steel);box(x,4.91,z,.26,.24,1.2,iron)}}
for(let i=0;i<5;i++)vessel(80+i*7,-7,2.97,R(5,9),['PLS','BLS','TK 03','TK 04','TK 05'][i],i%2?steel:white);
shed(90,-27,29,8,15);
const golden=new T.MeshBasicMaterial({color:0xffca46});
let ads=tracer([[76.4,5.28,14.52],[76.4,1.7,14.52],[78.9,1.7,14.1],[78.9,5.51,14.1],[80.88,5.51,14.46]],13,.085,golden,6);
let elu=tracer([[101,7,12],[101,11.95,12],[107,11.95,12],[107,11.16,12]],8,.213,golden,5);
let ret=tracer([[107,2.2,12],[109,2.2,12],[109,2.2,7],[119,2.2,7],[119,2.2,13]],10,.205,golden,6);
const carbon=group(77,3.46,14.38);
for(let i=0;i<120;i++){let a=R(-.62,.62);rock(a,R(-1.43,1.44),.12-.15*a*a,.134,i%11?dark:gold,carbon)}batch(carbon);
box(0,0,-.065,1.46,3.15,.3,iron,carbon);
// Gold room, open front for the camera
box(128,.12,15,27,.22,18,cement);box(128,5.2,6.1,27,10.4,.3,steel);
box(141.41,5,15,.27,10,18,steel);box(128,10.22,15,27,.41,18,iron);
for(let j=0;j<12;j++){let x=115+j*2.38;box(x,5.16,6.41,.21,10.35,.23,iron);box(x,9.72,15,.17,.44,18,steel);
 box(x,9.43,15,.25,.13,6,new T.MeshBasicMaterial({color:0xfff3e6}))}
for(let j=0;j<6;j++)beam([115,4+j*.48,6.9],[141,4+j*.48,6.9],.122,j%2?brushed:iron);
const inside=new T.PointLight(0xfff2da,106,19);inside.position.set(123,7,15);scene.add(inside);
for(let i=0;i<2;i++){
 let x=119.3+i*5.2;box(x,1.3,14,4.66,2.09,3.72,steel);
 box(x,2.35,14,4.31,.1,3.34,water);
 for(let a of [-1,1]){box(x,2.46,14+a*1.81,4.69,.34,.28,brushed);box(x+a*2.25,2.46,14,.23,.34,3.88,brushed)}
 for(let k=0;k<13;k++){let u=x-1.93+k*.32;box(u,2.26,14,.095,.92,3.25,k%2?iron:0x9b8462);box(u,2.78,14,.15,.16,3.95,0xc08047);box(u,2.85,14+1.58*(k%2?1:-1),.19,.17,.24,iron)}
 sign('EW  0'+(i+1),x,1.58,15.88,2.12,.64);
 for(let j=0;j<40;j++){let bubble=mesh(stone,golden,R(x-2,x+2),2.5,R(12.5,15.5),.024,.024,.024);bubble.userData.move=true;
 tick(t=>{bubble.position.y=2.36+((t*.42+j*.657)% .36);bubble.visible=t>=shots.ew.start})}
}
sign('GOLD  ROOM',132,7.8,6.65,6.3,1.12);
box(131,1.04,13,5.4,1.66,5.3,iron);cyl(131,3.09,13,2.36,3.29,0x555353);
for(let y of [1.76,2.21,4.42])cyl(131,y,13,2.46,.17,iron);
const molten=new T.MeshBasicMaterial({color:0xffb431}),hot=new T.MeshBasicMaterial({color:0xfff6b9});
cyl(131,4.78,13,2.14,.12,molten);cyl(131,4.86,13,1.91,.08,hot);
box(131,4.69,15.68,1.24,.34,2.13,iron);
for(let a of [-1,1])box(131+a*.57,4.91,15.65,.16,.4,2.13,iron);
let lip=box(131,4.901,15.7,.98,.105,2.11,molten);lip.userData.move=true;
let flame=new T.PointLight(0xff7525,48,9);scene.add(flame);flame.position.set(131,3.16,17.63);
let stream=group(131,4.91,16.84);cyl(0,-.5,0,.16,1,molten,stream);cyl(0,-.5,.092,.089,1,hot,stream);
box(131,1.03,17.02,6.6,1.62,2.95,iron);
for(let j of [-1,0,1]){let x=131+j*2.1;box(x,1.97,17,1.83,.31,2.66,dark);
 for(let a of [-1,1]){box(x+a*.84,2.24,17,.16,.42,2.66,iron);box(x,2.24,17+a*1.25,1.83,.42,.17,iron)}}
let pool=box(131,2.15,17,1.51,.17,2.37,molten);pool.userData.move=true;
tick(t=>{stream.scale.y=2.71+.046*Math.cos(t*23);stream.scale.x=1+.08*Math.sin(19*t);flame.intensity=52+4*Math.sin(t*18)+2*Math.cos(t*31);pool.position.y=2.19+.17*(phase('pour'))});
for(let j=0;j<38;j++){
 let spark=mesh(stone,golden,0,0,0,.022,.026,.02);spark.userData.move=true;spark.visible=false;
 tick(t=>{spark.visible=phase('pour')>.11&&phase('pour')<.94;let q=(t*1.34+j*.23)%1;spark.position.set(131+q*Math.cos(j*17)*1.21,2.34+q*(1-q)*(j%5+1),16.92+q*Math.sin(j*17)*1.26)})}
box(137,1.22,17,5.52,2,3.75,iron);box(137,2.26,17,5.6,.15,3.8,0x414549);
const metalGold=mat(0xffc452,{roughness:.29,metalness:.68});
let env=paint(256,128,(g,w,h)=>{let grad=g.createLinearGradient(0,0,0,h);for(let [v,c] of [[0,'#c8d6e6'],[.34,'#97afc0'],[.48,'#fffbef'],[.53,'#33393d'],[.67,'#aaa092'],[1,'#444341']])grad.addColorStop(v,c);g.fillStyle=grad;g.fillRect(0,0,w,h);g.fillStyle='#ffffff';for(let i=0;i<5;i++)g.fillRect(i*58,9,11,63)});
env.mapping=T.EquirectangularReflectionMapping;metalGold.envMap=env;metalGold.envMapIntensity=1.42;brushed.envMap=env;brushed.envMapIntensity=.63;
for(let j=0;j<3;j++){
 let x=135.48+j*1.52;ao(x,17,2.7,3.65,2.358);
 let bar=new T.RoundedBoxGeometry(1.36,.65,2.53,3,.075),a=bar.attributes.position;for(let k=0;k<a.count;k++){let q=1-a.getY(k)*.33;a.setX(k,a.getX(k)*q);a.setZ(k,a.getZ(k)*q)}bar.computeVertexNormals();mesh(bar,metalGold,x,2.68,17);
 let stamp=sign('DORÉ',x,3.011,17,.93,.32,'#c18729','#694111');stamp.rotation.x=-Math.PI/2
}

// Planar reflection of the live plant. Ripple normals distort the reflected view.
const mirrorCamera=new T.PerspectiveCamera(),reflection=new T.WebGLRenderTarget(640,384,{depthBuffer:true}),waterline=new T.Plane(V(0,1,0),-.85);
const shadersNoise=`
float rnd2(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float noise2(vec2 x){vec2 i=floor(x),a=fract(x);a=a*a*(3.-2.*a);return mix(mix(rnd2(i),rnd2(i+vec2(1.,0.)),a.x),mix(rnd2(i+vec2(0.,1.)),rnd2(i+1.),a.x),a.y);}
float fb(vec2 p){return .54*noise2(p)+.26*noise2(2.14*p)+.135*noise2(4.27*p)+.065*noise2(8.53*p);}
`;
const waterSurface=new T.ShaderMaterial({
 uniforms:{reflectionTex:{value:reflection.texture},M:{value:new T.Matrix4()},t:{value:0}},
 vertexShader:`uniform mat4 M;varying vec4 rc;varying vec3 wp;
 void main(){vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;rc=M*w;gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:`uniform sampler2D reflectionTex;uniform float t;varying vec4 rc;varying vec3 wp;
 ${shadersNoise}
 float level(vec2 p){
  float d=length(p-vec2(55.,11.6));
  return .033*fb(p*vec2(2.2,4.3)+vec2(t*.64,-t*.81))+.014*fb(p*vec2(5.,9.)-vec2(t*.86,t*.65))+.015*sin(d*13.-t*5.1)*exp(-.59*d);
 }
 void main(){
  vec2 p=wp.xz;float h=level(p);
  vec3 N=normalize(vec3(h-level(p+vec2(.045,0.)),.05,h-level(p+vec2(0.,.045))));
  vec3 dir=normalize(cameraPosition-wp);
  float f=.155+.78*pow(1.-clamp(dot(dir,N),0.,1.),3.);
  vec2 st=clamp(.5+.5*rc.xy/rc.w+N.xz*vec2(.051,.109),.002,.998);
  vec3 reflected=texture2D(reflectionTex,st).rgb;
  float spec=pow(max(dot(reflect(-normalize(vec3(.82,.73,.34)),N),dir),0.),158.);
  vec3 deep=mix(vec3(.008,.078,.075),vec3(.02,.172,.151),fb(p*.68+N.xz));
  gl_FragColor=vec4(mix(deep,reflected,f)+spec*vec3(3.2,2.7,1.9)+vec3(.17,.29,.26)*smoothstep(.085,.22,length(N.xz)),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`
});
function mirrorPass(){
 const q=quality.selectedIndex,sz=q===1?1104:q===2?360:720,h=Math.round(sz/clamp(camera.aspect,.7,2.6));
 if(reflection.width!==sz||reflection.height!==h)reflection.setSize(sz,h);
 const look=camera.getWorldDirection(V()).add(camera.position);
 mirrorCamera.copy(camera);mirrorCamera.position.y=1.68-camera.position.y;look.y=1.68-look.y;
 mirrorCamera.up.set(0,-1,0);mirrorCamera.lookAt(look);mirrorCamera.updateMatrixWorld();
 waterSurface.uniforms.M.value.multiplyMatrices(mirrorCamera.projectionMatrix,mirrorCamera.matrixWorldInverse);
 waterSurface.uniforms.t.value=time;
 let planes=renderer.clippingPlanes;
 wv.visible=false;renderer.setRenderTarget(reflection);renderer.clippingPlanes=[waterline];
 try{renderer.render(scene,mirrorCamera)}
 finally{renderer.clippingPlanes=planes;renderer.setRenderTarget(null);wv.visible=true}
}
// Dust concentrations at the wheels, bucket and crusher
const dustTexture=paint(128,128,(g,w,h)=>{
 let a=g.createImageData(w,h),data=a.data;
 for(let j=0,k=0;j<h;j++)for(let i=0;i<w;i++){
 let u=(i-64)/64,v=(j-64)/64,r=Math.hypot(u,v);
 let f=clamp(.78+.44*N(u*4,v*4)+.27*N(u*12,v*12)+.15*N(u*24,v*24));
 data[k++]=237;data[k++]=202;data[k++]=159;data[k++]=Math.floor(255*f*smooth(1-r))
 }g.putImageData(a,0,0)
});

function plume(origin,n,period,rise,size,opacity,trail){
 let list=[];
 for(let i=0;i<n;i++){let mat=new T.SpriteMaterial({map:dustTexture,transparent:true,opacity:0,depthWrite:false,rotation:rnd()*6});
 let o=new T.Sprite(mat);origin.add(o);list.push([o,i/n,R(-1,1),R(-1,1)])}
 let update=(t,strength)=>{
  for(let [o,a,b,c] of list){
   o.visible=strength>.005;if(!o.visible)continue;
   let q=(t/period+a)%1,r=size*(.31+q*.97);
   o.position.set(-trail*q+b*(.35+q)*size*.34,rise*q+.29,c*size*.43);
   o.scale.set(r*1.31,r,1);o.material.opacity=strength*opacity*smooth(q*8)*(1-smooth((q-.21)/.79));
   o.material.rotation=6*a+t*b*.18
  }
 };return update
}
const roadDust=plume(group(-2.92,.13,0,rampTruck.g),26,2.25,1.72,5.6,.36,9.6);
const loadDust=plume(group(8.45,4.03,-.31,floorGroup),19,1.54,2.27,3.07,.27,1);
const mineDust=plume(group(.4,1.6,-7.4,floorGroup),16,2.32,2.6,4.11,.28,1.4);
const limeDust=plume(group(-9.8,5.35,0),13,.51,.37,.83,.095,.58);
const bagDust=plume(group(-3.1,.45,0,bagTruck.g),17,1.76,1.69,2.3,.19,4);
const hopperDust=plume(group(-60.92,10.44,0),24,2.39,2.6,4.16,.23,-2.46);
const jawDust=plume(group(-51,2.39,0),14,1.55,1.05,1.86,.19,-1.54);
const stackDust=plume(group(27.61,9.3,-9),21,2.03,2.28,4.84,.28,1.5);
// DC busbars. Moving markers indicate conventional current, not an electrical arc.
const copper=mat(0xc98954,{metalness:.52,roughness:.31});
let electric=group(0,0,0),signal=[];
box(115.86,1.71,13.91,1.65,2.96,3.49,0x3c4c55,electric,true);
sign('DC',115.86,2.37,15.68,1.08,.52,'#2b3439','#ffdd99',electric);
for(let i=0;i<7;i++)box(115.86,.68+i*.16,15.68,1.17,.08,.04,dark,electric);
for(let s of [1,-1]){
 let z=14+s*1.58,x=119.3;
 box(121.38,2.97,z,10.87,.14,.218,copper,electric);
 let tint=s>0?0xffbd46:0x69dfff;
 let m=new T.MeshBasicMaterial({color:tint,toneMapped:false});
 for(let i=0;i<12;i++){let o=mesh(ball,m,0,3.087,z,.135,.052,.064,electric);signal.push([o,s,i/12])}
 sign(s>0?'+':'−',116.92,3.28,z+.12,.51,.51,s>0?'#c46623':'#136184','#ffffff',electric);
}
for(let j=0;j<2;j++)for(let k=0;k<13;k++){
 let x=119.3+5.2*j-1.93+k*.32;
 let o=mesh(plate,new T.MeshBasicMaterial({color:k%2?0xffc46d:0x6ee6ff,transparent:true,opacity:.44,depthWrite:false}),x,2.87,14,.055,2.79,1,electric);
 o.rotation.x=-Math.PI/2
}
const bathGlow=new T.PointLight(0xff8823,130,10);bathGlow.position.set(131,5.37,13.2);scene.add(bathGlow);
const fireGroup=group(131,4.87,13);
const fireShader=new T.ShaderMaterial({
 transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
 uniforms:{t:{value:0}},
 vertexShader:`varying vec2 uv0;varying float off;
 void main(){uv0=uv;off=modelMatrix[3].x*2.+modelMatrix[3].z*5.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec2 uv0;varying float off;uniform float t;
 ${shadersNoise}
 void main(){
 vec2 p=uv0;float y=p.y,x=(p.x-.5)*2.;
 float swirl=fb(vec2(3.*x+off,y*3.3-2.61*t))-.46;
 x+=.72*swirl*y;float f=fb(vec2(x*3.3+off+swirl*.73,3.3*y-3.27*t));
 float flame=(1.-abs(x))*(1.-y)+.68*(f-.48)-.26*y;
 float a=smoothstep(.06,.48,flame)*(1.-smoothstep(.71,.98,y))*(1.-smoothstep(.72,1.,abs(x)));
 vec3 c=mix(vec3(1.,.075,.009),vec3(1.,.65,.063),smoothstep(.1,.65,flame));
 c=mix(c,vec3(1.,.94,.59),smoothstep(.66,.98,flame));gl_FragColor=vec4(c,a*.86);
 }`
});
for(let i=0;i<13;i++){
 let a=i*TAU/13,h=R(1,2.27),o=mesh(plate,fireShader,1.39*Math.cos(a),h*.5,1.39*Math.sin(a),1.62,h,1,fireGroup);o.rotation.y=-a+1.53;
}
let cinders=new T.InstancedMesh(stone,golden,48);cinders.frustumCulled=false;fireGroup.add(cinders);
const furnaceBath=new T.ShaderMaterial({
 uniforms:{t:{value:0}},vertexShader:`varying vec3 objectPt;void main(){objectPt=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform float t;varying vec3 objectPt;
 ${shadersNoise}
 void main(){vec2 p=objectPt.xz;float c=fb(4.*p+fb(2.*p+t*.41)*1.35+t*.19);
 vec3 color=mix(vec3(1.,.16,.012),vec3(1.,.95,.56),smoothstep(.23,.73,c));
 gl_FragColor=vec4(color,1.);}`
});
let melt=cyl(131,4.918,13,1.915,.032,furnaceBath);melt.castShadow=false;
// A local screen-space heat shimmer distorts only the air above the hot source.
const heatTarget=new T.WebGLRenderTarget(1,1,{depthBuffer:true,type:renderer.extensions?.has("EXT_color_buffer_float")?T.HalfFloatType:T.UnsignedByteType}),heatScene=new T.Scene(),heatCam=new T.OrthographicCamera(-1,1,1,-1,0,1);
const heatShader=new T.ShaderMaterial({
 uniforms:{frameTex:{value:heatTarget.texture},t:{value:0},focus:{value:new T.Vector2()},extent:{value:new T.Vector2()}},
 depthTest:false,depthWrite:false,
 vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`uniform sampler2D frameTex;uniform vec2 focus,extent;uniform float t;varying vec2 v;
 ${shadersNoise}
 void main(){vec2 local=(v-focus)/extent;float falloff=1.-smoothstep(.16,1.,length(local*vec2(.97,.78)));
 float d=fb(vec2(8.*local.x,6.*local.y-3.7*t))-.5;
 vec2 duv=vec2(d*.009,sin(local.x*24.+d*4.+t*2.)*.0017)*falloff;
 vec3 rgb=texture2D(frameTex,clamp(v+duv,.001,.999)).rgb;
 rgb+=vec3(.23,.062,.004)*falloff*(.87+d);
 gl_FragColor=vec4(rgb,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`
});
const heatQuad=new T.Mesh(new T.PlaneGeometry(2,2),heatShader);heatQuad.frustumCulled=false;heatScene.add(heatQuad);
function heatPass(id){
 const size=renderer.getDrawingBufferSize(new T.Vector2());
 if(heatTarget.width!==size.x||heatTarget.height!==size.y)heatTarget.setSize(size.x,size.y);
 const spot=(id==='fire'?V(131,5.93,13):V(131,4.19,16.8)),d=Math.max(.8,camera.position.distanceTo(spot));
 spot.project(camera);let h=(id==='fire'?2.1:1.22)/(2*d*Math.tan(camera.fov*Math.PI/360));
 heatShader.uniforms.t.value=time;heatShader.uniforms.focus.value.set(.5+spot.x*.5,.5+spot.y*.5);heatShader.uniforms.extent.value.set(h/camera.aspect,h);
 renderer.setRenderTarget(heatTarget);
 try{renderer.render(scene,camera)}finally{renderer.setRenderTarget(null)}
 renderer.render(heatScene,heatCam)
}
function updateFX(row,u){
 let id=row.id,t=time,ex=phase('load'),dump=phase('dump'),pour=phase('pour');
 let atMine=row[0]<=1;
 pit.visible=atMine||id==='opp'||id==='rom';scene.fog.density=(row.guide||id==="welcome")?.0028:id==='map'?.00112:id==='pit'?.00165:['ridge','baganite'].includes(id)?.0036:.0068;
 if(atMine){
  dig(id==='load'?u:id==='ridge'?.17:.47);
  let localTime=(row.guide||id==="welcome")?t*.52:t-shots.map.start;
  let f=id==='road'?.588+.126*u:.503+localTime*.0027;onRoad(rampTruck,f);onRoad(second,.113+localTime*.0035);
 }
 limeDust(t,id==='lime'?1:0);bagDust(t,atMine?1:0);roadDust(t,atMine?1:0);loadDust(t,smooth((ex-.62)/.1)*(1-smooth((ex-.81)/.19)));mineDust(t,id==='load'?1-smooth((u-.25)/.32):0);
 hopperDust(t,row[0]===2?.76:0);jawDust(t,id==='jaw'?.88:0);stackDust(t,smooth((dump-.14)/.18)*(1-smooth((dump-.69)/.29)));
 const active=id==='ew';
 electric.visible=active||id==='fire'||id==='pour';
 signal.forEach(([o,s,k])=>{o.visible=active;o.position.x=116.55+10.01*((k+time*.285*s+200)%1)});
 let heat=id==='fire'||id==='pour';
 fireGroup.visible=heat;fireShader.uniforms.t.value=t;furnaceBath.uniforms.t.value=t;
 flame.intensity*=id==='pour'?1:.035;bathGlow.intensity=heat?115+15*Math.sin(t*8.6)+11*Math.sin(t*18.55):0;
 if(heat){
 for(let i=0;i<48;i++){
 let q=(i*.359+t*.69)%1,a=i*2.71+q*.66;
 dummy.position.set(Math.cos(a)*(1.13+q*.65),.15+q*(1.45+i%4*.54),Math.sin(a)*(1+q*.61));dummy.scale.set(.022,.068,.022).multiplyScalar(1-q);dummy.rotation.set(0,0,.24*Math.sin(i+t));dummy.updateMatrix();cinders.setMatrixAt(i,dummy.matrix)
 }cinders.instanceMatrix.needsUpdate=true
 }
 lip.visible=stream.visible=id==='pour'&&pour<.96;
 stream.scale.y=(4.91-pool.position.y)*smooth(pour*8+.12);
 stream.scale.x*=1-smooth((pour-.84)/.12);stream.scale.z=stream.scale.x;
 pool.visible=pour>.09;pool.scale.x=1.51*(.06+.94*smooth((pour-.09)/.25));pool.scale.z=2.37*(.06+.94*smooth((pour-.09)/.28));
 wv.material=(['pond','pump','pad','ils','pondGuard'].includes(id))?waterSurface:water;
}
function drawScene(id){
 if(wv.visible&&wv.material===waterSurface)mirrorPass();
 if((id==='fire'||id==='pour')&&quality.selectedIndex!==2)heatPass(id);
 else renderer.render(scene,camera)
}

// Illustrative access checkpoint and emergency wash station. No operational coordinates.
{
 const post=group(86,0,26),green=0x24685f,grey=0xc7cdca,stopRed=0xbb3026;
 box(0,.072,0,10,.144,5.2,cement,post);
 for(let x of [-2.7,.2,2.7])for(let z of [-1.8,1.8]){
  box(x,1.8,z,.16,3.42,.16,grey,post);box(x,.37,z,.31,.5,.31,iron,post)
 }
 box(-.02,3.57,0,6.34,.28,4.64,green,post);
 for(let x=-3;x<=3;x+=.19)box(x,3.72,0,.044,.055,4.6,steel,post);
 box(0,3.16,2,5.65,.58,.2,0x293738,post);
 sign('SECURITY CHECK',0,3.16,2.114,4.3,.46,'#243439','#ffedcd',post);
 box(1.45,1.52,0,2.41,2.75,3.6,grey,post);
 for(let z of [-1.83,1.83]){
  box(1.45,1.86,z,2.23,1.46,.12,iron,post);
  for(let i of [-1,1])box(1.45+i*.54,1.86,z,.998,1.28,.15,0x20434b,post);
  box(1.45,1.1,z,2.35,.09,.45,green,post)
 }
 sign('ADR',1.45,.72,1.815,1.25,.44,'#285953','#ffffff',post);
 for(let x of [-2.6,.11]){cyl(x,.64,2.21,.105,1,gold,post);for(let y of [.47,.91])cyl(x,y,2.21,.11,.15,dark,post)}
 box(-1.25,1.14,1.78,2.64,.114,.09,white,post);
 for(let x=-2.42;x<=0;x+=.42)box(x,1.14,1.78,.19,.12,.1,stopRed,post);
 for(let i of [-1,1]){
  let c=4*i;box(c,1.21,0,2.5,2.11,.045,steel,post);
  for(let y of [.3,2.15])box(c,y,.035,2.54,.088,.06,iron,post);
  for(let x=-1.2;x<1.25;x+=.21)box(c+x,1.2,.025,.033,2.1,.047,green,post)
 }
 batch(post);
 const wash=group(95,.15,17),enamel=mat(0x08734c,{roughness:.27,metalness:.28});
 box(0,.015,.23,3.25,.03,1.9,iron,wash);
 for(let x=-1.59;x<1.61;x+=.073)box(x,.034,.23,.018,.012,1.88,brushed,wash);
 for(let x of [-1.6,1.6])box(x,.047,.22,.07,.018,1.91,gold,wash);
 cyl(0,.103,0,.196,.14,brushed,wash);
 pipe([[0,.1,0],[0,2.49,0],[0,2.49,.69],[0,2.33,.69]],.052,enamel,wash);
 for(let y of [.2,.9,1.09,2.28])cyl(0,y,0,.07,.075,brushed,wash);
 mesh(new T.CylinderGeometry(.08,.245,.15,24),enamel,0,2.285,.69,1,1,1,wash);
 cyl(0,2.21,.69,.249,.034,brushed,wash);
 pipe([[0,2.4,.12],[.44,2.4,.12],[.44,1.6,.12]],.017,brushed,wash);
 pipe([[.44,1.6,.12],[.32,1.43,.12],[.56,1.43,.12],[.44,1.6,.12]],.021,gold,wash);
 pipe([[0,.78,0],[0,.78,.394],[0,.95,.394]],.037,enamel,wash);
 mesh(new T.CylinderGeometry(.286,.11,.12,28,1,true),enamel,0,.915,.394,1,1,1,wash);
 cyl(0,.962,.394,.257,.016,brushed,wash);
 const rim=mesh(new T.TorusGeometry(.285,.016,6,32),enamel,0,.982,.394,1,1,1,wash);rim.rotation.x=Math.PI/2;
 for(let x of [-1,1]){
  pipe([[0,.98,.394],[x*.155,1,.394],[x*.155,1.077,.394]],.019,brushed,wash);
  cyl(x*.155,1.089,.394,.043,.055,gold,wash)
 }
 box(.31,.88,.29,.15,.177,.035,stopRed,wash,true);
 box(-.5,1.86,0,1.02,.037,.042,iron,wash);
 box(-.58,1.86,.045,.61,.45,.041,green,wash);
 for(let [w,h] of [[.07,.29],[.29,.07]])box(-.58,1.86,.071,w,h,.016,white,wash);
 box(0,2.76,0,.037,.54,.039,iron,wash);
 box(0,2.91,.01,.82,.13,.128,iron,wash,true);
 box(0,2.91,.083,.74,.088,.065,mat(0x50ff86,{emissive:0x13ff52,emissiveIntensity:1.35}),wash,true);
 box(1.17,.81,0,.085,1.6,.085,iron,wash);box(1.17,1.43,.1,.56,.62,.24,stopRed,wash,true);
 box(1.17,1.64,.12,.61,.24,.27,0xbb1612,wash,true);
 sign('MSDS',1.17,1.64,.261,.44,.139,'#ffcd31','#151815',wash);
 batch(wash)
}

// Heap leach · selected cross sections and auxiliary circuits, in model coordinates.
{
 const ochre=0xf4a91c,windowMat=mat(0x264956,{metalness:.32,roughness:.23});
 const dozer=group(31,7.8,-15),blade=group(3.18,.12,0,dozer),front=group(4,0,0,dozer);
 const b=(x,y,z,w,h,d,c=ochre,p=dozer)=>box(x,y,z,w,h,d,c,p,true);
 b(-.2,1,0,4.9,1.35,2.56);b(.94,1.99,0,2,1.27,2.3);b(-.96,2.54,0,1.99,1.94,2.12,windowMat);b(-.96,3.58,0,2.32,.19,2.45);
 b(1.96,2.05,0,.08,1.05,1.98,dark);
 for(let j=0;j<8;j++)b(2.01,1.67+j*.11,0,.045,.03,1.88,iron);
 for(let z of [-1,1]){
  for(let x of [-1.94,-.8,.04])b(x,2.61,z*1.07,.11,1.97,.11);
  b(-1,1.93,z*1.11,2,.12,.12);
  b(-.23,.71,z*1.52,5.2,1.3,.82,dark);b(-.23,.76,z*1.95,4.49,.62,.09);
  for(let j=0;j<6;j++)cyl(-2.15+j*.77,.68,z*1.98,.34,.12,iron,dozer).rotation.x=Math.PI/2;
  for(let j=0;j<19;j++)for(let y of [.065,1.36])b(-2.66+j*.27,y,z*1.52,.2,.115,.9,iron);
  beam([-.9,.75,z*2.1],[3.21,.65,z*2.1],.2,ochre,dozer,true);
  beam([1.45,2.39,z*1.12],[3.24,1.16,z*1.74],.097,brushed,dozer);
  b(0,.76,2.28*z,.69,1.63,.14,ochre,blade)
 }
 cyl(1.1,3,.78,.097,1.39,iron,dozer);cyl(1.1,3.72,.78,.143,.12,iron,dozer);
 for(let j=0;j<6;j++)b(.11*Math.pow(j-2,2)*.36,j*.255+.14,0,.16,.295,4.54,ochre,blade);
 b(.25,.046,0,.39,.14,4.68,brushed,blade);
 sign('DOZER',-.89,1.69,1.168,1.17,.27,'#263036','#ffcd60',dozer);
 pile(.17,0,0,1.1,1.24,2.18,oreMat,front);
 batch(blade);batch(front);batch(dozer);
 const tracks=group(28,7.81,-15);
 for(let j=0;j<26;j++)for(let z of [-1.52,1.52])box(.25*j,.01,z,.105,.032,.89,0x6b4b31,tracks);
 batch(tracks);
 const dirt=plume(front,16,1.9,1.24,1.98,.19,1.2);
 const art=group(0,0,0);
 for(let [y,h,c,z] of [[.142,.284,0x946439,3.81],[.402,.236,0xbd7044,3.67],[.59,.14,hdpe,3.54],[.953,.586,0x8d8b82,3.4]]){
   box(44,y,z-.44,43,h,.88,c,art);
 }
 for(let j=0;j<320;j++)rock(R(23,65),R(.72,1.17),3.415,R(.035,.113),j%2?iron:0xb8aca1,art);
 for(let x=27;x<=60;x+=2){
  beam([x,.99,3.32],[x,.99,3.94],.16,hdpe,art);
  for(let j=0;j<7;j++)beam([x,.99,3.39+j*.077],[x,.99,3.425+j*.077],.177,iron,art)
 }
 beam([27,.99,3.94],[59,.99,3.94],.174,hdpe,art);
 beam([55,.99,3.94],[55,1,3.26],.21,aqua,art);
 for(let [y,txt,c] of [[1.72,'ORE','#744b2e'],[.99,'GRAVEL','#524d45'],[.61,'HDPE','#1b2f36'],[.38,'CLAY','#935337'],[.15,'LAND FILL','#71503a']]){
  sign(txt,46,y,4.28,1.25,.185,c,'#ffffff',art);
 }
 batch(art);
 const collection=tracer([[49,4.3,3.14],[49,1,3.14],[49,1,3.94],[55,1,3.94],[55,1,8.35]],17,.195,bright,5);
 const back=0x388d9a;
 const ilsPath=[[27,1,22],[27,1.7,22],[35.7,1.7,22],[35.7,1.7,6.7],[67.6,1.7,6.7],[67.6,1.7,1.1],[68,1.02,1.1]];
 pipe(ilsPath,.155,back);const recirc=tracer(ilsPath,40,.175,bright,9);
 cyl(35.7,1.7,19,.44,1.63,steel).rotation.x=Math.PI/2;box(35.7,.57,19,1.6,1.14,2.4,cement);
 // Continuous barrier around both ponds with warning signs and lifebuoy.
 const barrier=group(0,0,0);
 function fence(x,z,X,Z){
  let n=Math.ceil(Math.hypot(X-x,Z-z)/2.6);
  for(let j=0;j<n;j++)cyl(mix(x,X,j/n),.96,mix(z,Z,j/n),.05,1.92,brushed,barrier);
  for(let y of [.37,1.03,1.8])beam([x,y,z],[X,y,Z],.039,y===1.8?gold:iron,barrier);
  let geo=new T.PlaneGeometry(Math.hypot(X-x,Z-z),1.66,Math.ceil(n*4.5),4);
  let net=new T.LineSegments(new T.WireframeGeometry(geo),new T.LineBasicMaterial({color:0x879897,opacity:.34,transparent:true}));
  net.position.set((x+X)/2,.96,(z+Z)/2);net.rotation.y=-Math.atan2(Z-z,X-x);barrier.add(net)
 }
 for(let [a,b,c,d] of [[19,9,62,9],[62,9,62,30],[62,30,19,30],[19,30,19,9]])fence(a,b,c,d);
 for(let x of [24,41,56]){
  box(x,1.29,30.11,2.45,1.13,.08,white,barrier);
  sign('BAHAYA',x,1.56,30.161,2.33,.44,'#ab2c1a','#fff',barrier);
  sign('KOLAM SIANIDA',x,1.15,30.162,2.33,.33,'#f8c243','#151e23',barrier);
  sign('AKSES TERBATAS',x,.878,30.161,2.33,.22,'#fffcdd','#182326',barrier);
  for(let j=0;j<8;j++)mesh(new T.TorusGeometry(.47,.105,10,9,Math.PI/4+.001),j%2?white:0xf14b15,x+2.33,1.24,30.17,1,1,1,barrier).rotation.z=j*Math.PI/4
 }
 batch(barrier);
 // Side stream for excess water. Schematic, separate from the main PLS route.
 pond(25,39,10,8,'SWP');pond(58,39,11,8,'ECD');
 box(41,.11,39,17,.22,7,cement);
 vessel(34,39,1.12,4.7,'SCV',steel);
 for(let x of [39,43,47]){
  cyl(x,1.4,39,1.61,2.56,steel);cyl(x,2.7,39,1.54,.06,water);
  box(x,3.06,39,3.6,.18,.56,iron);cyl(x,3.52,39,.4,.83,steel);cyl(x,2.46,39,.071,1.5,iron);
  sign('WTP',x,1.66,40.62,1.47,.51)
 }
 const path=[[26,1,39],[26,2,39],[32,2,39],[32,5.99,39],[34,5.99,39],[34,5,39],[34,1,39],[36.24,1,39],[36.24,3,39],[49.5,3,39],[49.5,1.7,39],[56,1.7,39],[56,1,39]];
 pipe(path,.158,back);
 const treatment=tracer(path,32,.19,bright,8);
 const kiln=group(106,0,23);
 box(0,.15,0,11,.3,5,cement,kiln);
 for(let x of [-3,3]){box(x,1.09,0,1.17,1.85,3,steel,kiln);cyl(x,2.39,0,1.36,.56,iron,kiln).rotation.z=Math.PI/2}
 const drumBody=group(0,2.39,0,kiln);
 cyl(0,0,0,1.21,8.34,0x985234,drumBody).rotation.z=Math.PI/2;
 for(let i=0;i<12;i++)box(0,1.205*Math.cos(i*Math.PI/6),1.205*Math.sin(i*Math.PI/6),8.35,.048,.054,0x542f1b,drumBody);
 for(let x of [-4.1,-3.68,-1.3,1.3,3.68,4.1])cyl(x,0,0,1.264,.14,brushed,drumBody).rotation.z=Math.PI/2;
 for(let x of [-4.6,4.6])box(x,2.39,0,1,2.78,2.78,steel,kiln);
 pipe([[110.6,2.45,23],[110.6,5.21,23],[110.6,5.21,12],[108,5.21,12]],.18,iron);
 sign('CARBON REGENERATION',0,.87,1.56,4.65,.7,'#18363a','#ffe1a6',kiln);
 batch(drumBody);batch(kiln);
 tick(t=>{
  let id=cuts[chapter]?.id,q=smooth(phase('grade')),r=phase('toPad');
  loadout.g.visible=id!=='toPad'||r<1;
  if(id==='toPad'){loadout.g.position.x=6.3+8.28*smooth(r);loadout.roll(loadout.g.position.x-6.3)}
  else{loadout.g.position.x=6.3;loadout.roll(0);loadout.g.visible=t<shots.toPad.start}
  dumper.g.visible=t>=shots.pad.start&&t<shots.grade.start;
  let v=smooth((phase('dump')-.13)*1.72);
  stacked.scale.set(.35+.65*v,.05+.95*v,.35+.65*v);
  stacked.scale.y*=1-q*.94;
  dozer.visible=tracks.visible=id==='grade';dozer.position.z=-15+8*q;dozer.rotation.y=-Math.PI/2;dozer.position.x=30;
  tracks.position.set(30,7.81,-17);tracks.rotation.y=-Math.PI/2;tracks.scale.x=.03+q*1.23;
  front.scale.y=.84-.69*q;blade.position.y=.12+.22*smooth((q-.83)*6);
  dirt(t,id==='grade'?.68:0);
  for(let [i,branch] of sprinklerLines.entries())branch.visible=t<shots.toPad.start||t>=shots.irrigation.start+shots.irrigation[1]*i/10;
  drops.visible=t<shots.toPad.start||t>=shots.leach.start;
  collection.visible=id==='leach';
  recirc.visible=id==='ils';treatment.visible=id==='treat';
  drumBody.rotation.x=t*.41;
 })
}

const route=$('#route'),markerLayer=$('#markers'),micro=$('#micro'),main=$('main');
const stops=[
 ['Mining Pit','pit',[-208,-20,-3]],['OPP','opp',[-38,10,-6]],['Heap Leach','pad',[43,8,-7]],['ADR','gate',[86,6,13]],['Gold Room','ew',[130,10,14]]
];
const callouts=stops.map(([name,id],i)=>{
 const b=button(markerLayer,'<b>'+two(i+1)+'</b>'+name,()=>jump(shots[id].index));
 b.setAttribute('aria-label','Buka '+name);return b
});
const gfx=route.getContext('2d');
function overview(u){
 const W=innerWidth,H=innerHeight,portrait=W/H<1.12,dpr=Math.min(2,devicePixelRatio);
 if(route.width!==Math.round(W*dpr)||route.height!==Math.round(H*dpr)){route.width=Math.round(W*dpr);route.height=Math.round(H*dpr)}
 gfx.setTransform(dpr,0,0,dpr,0,0);gfx.clearRect(0,0,W,H);
 if(manual||!labels.checked){markerLayer.hidden=true;return}markerLayer.hidden=false;
 const current=reduce||!motion.checked?4:clamp((u-.055)*4.86,0,4);
 const nodes=stops.map(([label,id,pos])=>{
  let p=V(...pos).project(camera);return [(p.x*.5+.5)*W,(.5-p.y*.5)*H]
 });
 gfx.lineCap='round';gfx.lineJoin='round';
 function line(a,b,color,width){gfx.beginPath();gfx.moveTo(...a);gfx.lineTo(...b);gfx.strokeStyle=color;gfx.lineWidth=width;gfx.stroke()}
 function circle(a,r,color){gfx.beginPath();gfx.arc(...a,r,0,TAU);gfx.fillStyle=color;gfx.fill()}
 for(let i=1;i<5;i++){
  let a=nodes[i-1],b=nodes[i],f=clamp(current+1-i),p=[mix(a[0],b[0],f),mix(a[1],b[1],f)];
  line(a,b,'rgba(8,21,25,.45)',5);line(a,b,'#fff9',1.5);
  if(f>0)line(a,p,'#ffca54',2.7);
  if(f>0&&f<1){circle(p,10,'#ffe68633');circle(p,4,'#fff7da')}
 }
 nodes.forEach(([x,y],i)=>{
  let live=i<=current,accent=live?'#ffcc62':'#ffffff',a=[x,y],btn=callouts[i],s=i%2?-1:1;
  let lx=portrait?W*(i%2?.228:.77):clamp(x,69,W-69);
  let ly=portrait?clamp(H*(.183+.094*i),95,H*.589):clamp(y-s*clamp(H*.101,40,98),H<540?73:110,H*.555);
  if(!portrait&&i===1){lx-=W*.038;ly=Math.min(ly,H*.536)}
  if(!portrait&&i===2)lx-=W*.029;
  if(!portrait&&i===4)lx=clamp(lx+W*.027,64,W-64);
  if(portrait)lx=clamp(lx,61,W-61);
  line(a,[lx,ly],live?'#ffdc8acc':'#fff9',1.25);
  circle(a,8,'#0a151bba');circle(a,5.1,accent);circle(a,2.2,'#1d2528');
  btn.style.left=lx+'px';btn.style.top=ly+'px';btn.dataset.active=String(live)
 })
}
const areas=[
 ['Pani Ridge','ridge',[PIT,-18,0],[-89,8,0]],['Baganite','baganite',[BAGX,-11,BAGZ],[-89,8,0]],['ROM','rom',[-89,8,0]]
];
const branches=[
 ['CV001','cv1',[-51,1.9,0],[-35.5,10.5,0]],
 ['CV002','cv2',[-31,1.84,0],[-14,10.8,0]],
 ['CV003','cv3',[-14,6.46,2],[-14,5.79,14]],
 ['CV004','cv4',[-14,4.38,14],[-28,12.81,14]],
 ['CV005','cv5',[-28,2,15.43],[-28,5.7,0]],
 ['CV006','cv6',[-14,1.84,0],[5,14.81,0]]
];
function tagged(data){
 return data.map(([txt,id])=>{
  let b=button(markerLayer,txt,()=>jump(shots[id].index),'local');
  b.setAttribute('aria-label',txt+' · '+shots[id][2]);b.hidden=true;return b
 })
}
const mineLabels=tagged(areas),beltLabels=tagged(branches);
function localPlan(id,u){
 let W=innerWidth,H=innerHeight,small=W<610,vertical=camera.aspect<1.12,ratio=Math.min(2,devicePixelRatio);
 if(route.width!==Math.round(W*ratio)||route.height!==Math.round(H*ratio)){route.width=Math.round(W*ratio);route.height=Math.round(H*ratio)}
 gfx.setTransform(ratio,0,0,ratio,0,0);gfx.clearRect(0,0,W,H);
 markerLayer.hidden=manual||!labels.checked||scrub;
 if(markerLayer.hidden)return;
 const mine=id==='pit',data=mine?areas:branches,names=mine?mineLabels:beltLabels;
 function locate(v){let p=V(...v).project(camera);return [W*(1+p.x)/2,H*(1-p.y)/2]}
 function line(a,b,c,w){gfx.beginPath();gfx.moveTo(...a);gfx.lineTo(...b);gfx.strokeStyle=c;gfx.lineWidth=w;gfx.stroke()}
 const isStill=reduce||!motion.checked;
 let textY=$('article').getBoundingClientRect?.().top||H,placed=[];
 data.forEach(([txt,key,start,end],i)=>{
  let a=locate(start),b=end?locate(end):a,mid=mine?a:[mix(a[0],b[0],.5),mix(a[1],b[1],.5)];
  const loop=!mine&&i>=2&&i<=4,tint=loop?'#83f2e0':'#ffd370';
  if(end){
   line(a,b,'#081c25a6',5);line(a,b,tint,2);
   let d=Math.atan2(b[1]-a[1],b[0]-a[0]),f=isStill?.72:(u*(mine?2:3)+1-i*.13)%1;
   let q=[mix(a[0],b[0],f),mix(a[1],b[1],f)];
   for(let s of [-.63,.63])line(q,[q[0]-7*Math.cos(d+s),q[1]-7*Math.sin(d+s)],tint,2.5)
  }
  let x=mid[0],y=mid[1],offset=clamp(H*.065,26,51);
  if(mine){y-=i===2?0:offset*.75}
  else if(vertical){x+=i===3?-offset:offset;if(i===2||i===4){y+=i===2?offset:-offset;x=mid[0]-15}}
  else if(i===2||i===4)x+=(i===2?1:-1)*offset*1.36;
  else y+=(i===3?.83:-1)*offset;
  let w=mine?(i===0?96:78):(small?57:67),h=H<510?25:30;
  let y0=H<510?60:small?87:100,y1=Math.max(y0,Math.min(textY-h*.5-9,H*(H<540?.57:.618)));
  x=clamp(x,w*.5+6,W-6-w*.5);y=clamp(y,y0,y1);
  let best=1e8,lx=x,ly=y;
  for(let r=-3;r<=3;r++)for(let s=-2;s<=2;s++){
    let X=clamp(x+s*(w+4),w*.5+6,W-6-w*.5),Y=clamp(y+r*(h+4),y0,y1);
    let score=(X-x)**2+(Y-y)**2;
    for(let [a,b,c] of placed)if(Math.abs(X-a)<(w+c)*.5+4&&Math.abs(Y-b)<h+3)score+=1e6;
    if(score<best){lx=X;ly=Y;best=score}
  }
  placed.push([lx,ly,w]);line(mid,[lx,ly],tint,1.15);
  let el=names[i];el.style.left=lx+'px';el.style.top=ly+'px';el.style.color=tint;el.style.height=h+'px';el.style.width=w+'px';el.style.borderColor=tint+'aa'
 })
}
function updateSections(row){
 const showMap=row.id==='map',isOpp=row.id==='opp',isMine=row.id==='pit';
 route.hidden=markerLayer.hidden=!(showMap||isOpp||isMine);
 for(let el of callouts)el.hidden=!showMap;
 for(let el of beltLabels)el.hidden=!isOpp;
 for(let el of mineLabels)el.hidden=!isMine;
 micro.hidden=showMap||!!row.guide;main.dataset.map=String(showMap);micro.replaceChildren();
 if(showMap||row.guide)return;
 const group=cuts.filter(c=>c[0]===row[0]);
 const limit=innerWidth<365?3:innerWidth<620?4:innerWidth<910?6:9;
 let first=clamp(group.indexOf(row)-Math.floor(limit/2),0,Math.max(0,group.length-limit));
 for(let c of group.slice(first,first+limit)){
  let b=button(micro,c.short,()=>jump(c.index));if(c.id===row.id)b.setAttribute('aria-current','step');
  b.setAttribute('aria-label',c[2])
 }
}

haul.g.traverse(o=>o.castShadow=false);
batch(scene);
const outside=scene.children.filter(o=>{
 if(!o.isMesh||o.userData.move||o===sky||o===ground||o===forest||o===farTrees)return false;
 if(o.isInstancedMesh){
  if(!o.frustumCulled)return false;
  if(!o.boundingBox)o.computeBoundingBox();return o.boundingBox.max.x<112
 }
 return o.position.x<111&&o!==wv
});
const setting=$('#settings'),pin=$('#pin'),motion=$('#motion'),labels=$('#labels'),quality=$('#quality'),track=$('#track'),timing=$('#time'),playBtn=$('#play');
motion.checked=!reduce;
$('#mapBack').onclick=()=>jump(shots.map.index);
let last=-1,yaw=0,pitch=0,zoom=1,manual=false,scrub=false,autoRatio=1,performanceCount=0,performanceSum=0,playingBefore=false,lastSecond=-1,previousTime=-1;
const overlay=document.createElement('canvas');overlay.style.pointerEvents='none';overlay.hidden=true;canvas.after(overlay);
const ctx=overlay.getContext('2d',{alpha:false});
const areaButtons=stages.map((s,k)=>button($('nav'),s,()=>jump(k===0?shots.map.index:cuts.findIndex(c=>c[0]===k))));
const segments=cuts.map((c,i)=>{
 const b=button(track,'<i><b></b></i>',e=>{if(e.detail===0)jump(i)});
 b.style.flex=c[1];hint(b,c.guide?.topic===2?c.short:c[2]);return b.querySelector('b')
});
function setCamera(){yaw=pitch=0;zoom=1;dirty=true;manual=false}
jump=i=>{
 time=cuts[clamp(i,0,cuts.length-1)].start;setCamera();play(playing)
};
function toggle(){
 if(time>=duration){jump(0);play(true);return}
 play(!playing)
}
function resize(){
 let q=quality.selectedIndex,pixels=innerWidth*innerHeight;
 let ratio=q===1?Math.min(2,devicePixelRatio,Math.sqrt(4400000/pixels)):q===2?Math.min(1,Math.sqrt(800000/pixels)):Math.min(1.5,devicePixelRatio,Math.sqrt(2300000/pixels))*autoRatio;
 renderer.setPixelRatio(ratio);renderer.setSize(innerWidth,innerHeight,false);
 camera.aspect=innerWidth/innerHeight;
 let resolution=q===2?1024:q===1?3072:2048;
 if(sun.shadow.mapSize.x!==resolution){sun.shadow.mapSize.setScalar(resolution);sun.shadow.map?.dispose();sun.shadow.map=null;lastShadow=''}
 forest.count=q===2?Math.floor(nearCount*.72):nearCount;
 farTrees.count=q===2?Math.floor(farCount*.55):farCount;
 forest.geometry=(q===2||q===0&&autoRatio<.83)?lowLeaf:leaf;
 dirty=true
}
function settings(show){setting.hidden=!show;$('#gear').setAttribute('aria-expanded',String(show))}
$('#gear').onclick=()=>settings(setting.hidden);
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#settings,#gear'))settings(false)});
$('#reset').onclick=()=>{setCamera();settings(false)};
$('#homeBrand').onclick=()=>{jump(0);play(true)};
$('#begin').innerHTML='Mulai induksi'+svg('chev');
$('#begin').onclick=()=>{jump(shots.briefing.index);play(true)};
motion.onchange=setCamera;quality.onchange=()=>{autoRatio=1;resize()};labels.onchange=()=>dirty=true;
addEventListener('resize',()=>{resize();if(chapter>=0)updateSections(cuts[chapter])});
playBtn.onclick=toggle;$('#prev').onclick=()=>jump(chapter-1);
$('#next').onclick=()=>{if(chapter===cuts.length-1){question(0,0)}else jump(chapter+1)};
$('#speed').onclick=e=>{let rates=[.5,.75,1,1.25,1.5,2];speed=rates[(rates.indexOf(speed)+1)%rates.length];e.currentTarget.textContent=speed+'×'};
$('#full').hidden=!document.fullscreenEnabled;
$('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('#full').hidden=true}};
document.addEventListener('fullscreenchange',()=>icon(document.fullscreenElement?'exit':'full',document.fullscreenElement?'Keluar layar penuh':'Layar penuh','full'));
function seek(e){
 let r=track.getBoundingClientRect();time=duration*clamp((e.clientX-r.left)/r.width);
 setCamera()
}
track.onpointerdown=e=>{if(e.button!==0)return;playingBefore=playing;scrub=true;track.setPointerCapture(e.pointerId);play(false);seek(e)};
track.onpointermove=e=>{if(scrub)seek(e)};track.onlostpointercapture=()=>{scrub=false;play(time<duration&&playingBefore)};
document.addEventListener('keydown',e=>{
 if(dialog.open||e.target.matches('input,select'))return;
 if(e.key==='Escape'){settings(false);setCamera()}
 if(e.key==='ArrowRight'){e.preventDefault();jump(chapter+1)}
 if(e.key==='ArrowLeft'){e.preventDefault();jump(chapter-1)}
 if(e.key==='Home'){e.preventDefault();jump(0)}
 if(e.key==='End'){e.preventDefault();jump(cuts.length-1)}
 if(e.code==='Space'&&!e.target.matches('button')){e.preventDefault();toggle()}
});
const pointers=new Map();
function manualCamera(){manual=true;dirty=true}
canvas.onpointerdown=e=>{
 if(e.button!==0||scrub)return;
 canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,e);
};
canvas.onpointermove=e=>{
 let a=pointers.get(e.pointerId);if(!a)return;
 // Ignore normal touch jitter without hiding map labels or changing the viewpoint.
 if(!manual&&pointers.size===1&&Math.hypot(e.clientX-a.clientX,e.clientY-a.clientY)<7)return;
 manualCamera();
 if(pointers.size>1){
 let other=[...pointers.values()].find(b=>b!==a),dist=p=>Math.hypot(p.clientX-other.clientX,p.clientY-other.clientY);
 zoom=clamp(zoom*dist(a)/Math.max(1,dist(e)),.48,1.84)
 }else{yaw=clamp(yaw-(e.clientX-a.clientX)*.006,-1.54,1.54);pitch=clamp(pitch+(e.clientY-a.clientY)*.005,-.7,.93)}
 pointers.set(e.pointerId,e)
};
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>pointers.delete(e.pointerId);
canvas.onwheel=e=>{e.preventDefault();manualCamera();zoom=clamp(zoom*Math.exp(e.deltaY*.001),.48,1.84)};
canvas.ondblclick=setCamera;
const eye=V(),aim=V(),temp=V(),pt=V();
function pose(row,u){
 const id=row.id,underground=row[0]===1;
 // Reserve depth precision for distant geometry in aerial views.
 camera.near=(row.guide||id==="welcome")?1:id==='map'?12:id==='pit'||id==='opp'?1.5:.12;
 if(id==='map'){
   const wide=camera.aspect>=1.12,v=motion.checked?smooth(u):.48;
   if(wide){
    aim.set(-75,-6,-36);
    eye.set(mix(-87,-52,v),mix(243,235,v),mix(176,159,v));
    let d=eye.distanceTo(aim);
    eye.sub(aim).multiplyScalar(Math.max(1,504/(camera.aspect*.92*d))).add(aim);
    camera.fov=49;
   }else{
    aim.set(-47,-5,-42);eye.set(145-v*23,516-v*15,-29-v*24);camera.fov=65;
   }
   if(manual){eye.sub(aim).applyAxisAngle(yAxis,yaw).multiplyScalar(zoom);eye.y*=clamp(1+pitch,.48,1.8);eye.add(aim)}
   camera.position.copy(eye);camera.updateProjectionMatrix();camera.projectionMatrix.elements[9]=wide?-.17:-.216;
   camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();camera.lookAt(aim);camera.updateMatrixWorld();sky.position.copy(camera.position);
   lightAt(-60,0,220);return
 }

 const t=motion.checked?.53*u+.47*smooth(u):.45,portrait=clamp((1.32-camera.aspect)/.86);
 eye.fromArray(row[4]).lerp(temp.fromArray(row[6]),t);
 aim.fromArray(row[5]).lerp(temp.fromArray(row[7]),t);
 let arc=Math.sin(Math.PI*t);
 eye.y+=arc*(row[0]<3?.9:.29);eye.x+=arc*(id==='opp'?1.1:.37);
 if(id==='pit'||id==='opp'){
  const wide=camera.aspect>=1.12,k=motion.checked?smooth(u):.47,mining=id==='pit';
  if(mining){
   aim.set(-200,-4,-62);
   if(wide)eye.set(-17-18*k,209-13*k,-122-26*k);
   else eye.set(-165+28*k,231,98);
  }else{
   aim.set(-29,5,5);
   if(wide)eye.set(-32+k*6,68-5*k,34-6*k);
   else eye.set(8,82-4*k,7-k*5)
  }
  let d=eye.distanceTo(aim),width=wide?(mining?254:86):(mining?230:47);
  eye.sub(aim).multiplyScalar(Math.max(1,width/(2*Math.tan(row[8]*Math.PI/360)*camera.aspect*.9*d))).add(aim);
 }
 if(id==='ew')aim.x=mix(aim.x,121.21,portrait*.68);
 if(id==='leach')aim.y-=.54*t;
 if(id==='carbon')aim.x-=.65*portrait;
 if(id==='road'){
   let f=.588+u*.126,d=road(f+.001).sub(road(f-.001)).normalize();
   aim.copy(rampTruck.g.position);aim.x+=PIT;aim.y+=1.86;
   eye.copy(aim).addScaledVector(d,10.8-7*t).addScaledVector(V(-d.z,0,d.x),15+3*t);eye.y+=6.2-2*t;
   if(!motion.checked){eye.set(-212,12,-15);aim.set(-231,-2,-33)}
 }
 if(id==='baganite'){let p=bagTruck.g.position;temp.set(BAGX+p.x,p.y+2,BAGZ+p.z);aim.lerp(temp,(.18+.62*portrait)*t)}
 if(id==='load'){aim.x+=portrait*(.75+1.3*smooth(u));aim.y+=.45}
 let diff=temp.copy(eye).sub(aim),d=diff.length(),az=Math.atan2(diff.x,diff.z)+yaw,el=clamp(Math.asin(diff.y/d)+pitch,-.16,1.32);
 let wideScene=id==='pit'||id==='opp';let r=d*zoom*(wideScene?1:1+portrait*(row[0]===5?.055:.29));
 camera.position.setFromSphericalCoords(r,Math.PI/2-el,az).add(aim);
 camera.position.y=Math.max(camera.position.y,underground?bottom+.92:id==='dump'?8.21:id==='pond'?1.46:.85);
 if(row[0]===5){camera.position.y=Math.min(9.19,camera.position.y);camera.position.x=Math.min(140.85,camera.position.x)}
 camera.fov=row[8]+(wideScene?0:portrait*19)+(id==='dump'?3:0);
 camera.updateProjectionMatrix();
 camera.projectionMatrix.elements[9]=-(wideScene?.22:id==='dump'?.02:.088)-portrait*(wideScene?.05:.092);
 camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
 camera.lookAt(aim);camera.updateMatrixWorld();sky.position.copy(camera.position);
 lightAt(aim.x,aim.z,r);
 if(id==='load'&&quality.selectedIndex!==2&&Math.floor(time*10)!==previousTime){
  previousTime=Math.floor(time*10);renderer.shadowMap.needsUpdate=true
 }
}
function caption(row){
 ambience.scene(row);
 updateSections(row);const stage=row[0];areaButtons.forEach((b,i)=>{if(i===stage)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});
 $('#label').textContent=stage?two(stage)+' / '+names[stage]:'Pani Gold Mine   /   Alur utama';
 $('h1').textContent=row[2];$('article p').textContent=row[3];
 guideScene(row);
 const welcome=row.id==='welcome';
 main.dataset.welcome=String(welcome);$('#hosts').hidden=!welcome;
 if(welcome)$('#label').textContent='Pani Gold Mine';
 $('#pin button').onclick=()=>spotTopics[row.id]===undefined?detail(chapter):hazardPanel(spotTopics[row.id]);
 if(chapter===cuts.length-1)icon('learn','Mulai latihan','next');else icon('next','Tahap berikutnya');
 if(!reduce&&!scrub)$('article').animate([{opacity:.32,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:410,easing:'ease-out'});
}
function renderFrame(){
 let next=cuts.findIndex(c=>time<c.start+c[1]);if(next<0)next=cuts.length-1;
 let row=cuts[next],id=row.id,u=clamp((time-row.start)/row[1]);
 if(next!==chapter){
 if(scrub&&!overlay.hidden){overlay.getAnimations().forEach(a=>a.cancel());overlay.hidden=true}
 if(chapter>=0&&!scrub&&!reduce&&motion.checked&&ctx){
 drawScene(cuts[chapter].id);
 overlay.width=canvas.width;overlay.height=canvas.height;ctx.drawImage(canvas,0,0);overlay.hidden=false;
 overlay.getAnimations().forEach(a=>a.cancel());
 let fade=overlay.animate([{opacity:1},{opacity:0}],{duration:480,easing:'ease-in-out'});fade.onfinish=()=>overlay.hidden=true
 }
 if(manual)setCamera();
 chapter=next;caption(row)
 }

 for(let fn of dynamic)fn(time);
 const indoor=row[0]===5&&!manual;
 forest.visible=farTrees.visible=!indoor;ground.visible=!indoor;
 wv.visible=row[0]<5;
 carbon.visible=ads.visible=id==='carbon';elu.visible=ret.visible=id==='elute';
 for(let o of seeps)o.visible=id==='leach';
 updateFX(row,u);pose(row,u);
 for(const o of outside)o.visible=!indoor;
 pt.fromArray(row[10]);
 if(['toPad','grade','irrigation','treat','baganite','wire'].includes(id))pt.copy(aim);
 if(/^cv[1-6]$/.test(id))pt.copy(aim);
 if(id==='ew')pt.x=mix(120,123,u);
 if(id==='road')pt.copy(rampTruck.g.position).add(temp.set(PIT,4.22,0));
 if(id==='load')bucket.localToWorld(pt.set(0,-.7,0));
 if(id==='map')overview(u);else if(id==='pit'||id==='opp')localPlan(id,u);
 pt.project(camera);
 let labelText=row[9];
 if(pin.dataset.label!==labelText){$('#pin button').innerHTML=labelText+svg('plus');pin.dataset.label=labelText}
 let px=(pt.x+1)*innerWidth/2,py=(1-pt.y)*innerHeight/2;
 pin.hidden=id==="welcome"||!!row.guide||!labels.checked||manual||scrub||px<83||px>innerWidth-83||py<134||py>innerHeight*.65||pt.z>1||pt.z<0||id==='bar'||id==='map'||id==='pit'||id==='opp';
 if(!pin.hidden)pin.style.transform='translate('+px.toFixed(2)+'px,'+py.toFixed(2)+'px)';
 segments.forEach((s,i)=>s.style.transform='scaleX('+(i===chapter?u:i<chapter?1:0)+')');
 if(Math.floor(time)!==lastSecond){lastSecond=Math.floor(time);timing.innerHTML=clock(time)+'<span> / '+clock(duration)+'</span>'}
 drawScene(id);dirty=false
}
function frame(now){
 let dt=last<0?0:(now-last)*.001;last=now;
 if(playing&&!document.hidden&&dt>0){
 time=Math.min(duration,time+Math.min(.18,dt)*speed);
 if(time>=duration)play(false);
 if(quality.selectedIndex===0&&dt<.8){
 performanceSum+=dt;performanceCount++;
 if(performanceCount>=65){let avg=performanceSum/performanceCount;let target=autoRatio;
 if(avg>.045)target=Math.max(.63,autoRatio-.14);else if(avg<.021)target=Math.min(1,autoRatio+.07);
 if(target!==autoRatio){autoRatio=target;resize()}
 performanceSum=performanceCount=0}
 }
 }
 if(playing||dirty)renderFrame();if(rendererReady)requestAnimationFrame(frame)
}
document.addEventListener('visibilitychange',()=>last=-1);
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();failed()});
canvas.addEventListener('webglcontextrestored',()=>location.reload());
resize();play(playing);rendererReady=true;renderFrame();ambience.init();
$('#loading').hidden=true;requestAnimationFrame(frame);
}catch(err){console.error(err);failed()}
}

