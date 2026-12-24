/* Malay for the text that exists only in this demo. The app translates its own screens. English stays the default. */
(() => {
 const KEY='bioguard-language';
 // {Name in braces} in a Malay sentence is the name of a button, written the way the screen shows it.
 const words={
  // Management page, demo only
  '{label} (sample photo)':'{label} (foto contoh)','Demo (prewritten)':'Demo (sedia ditulis)','Demo photo could not be loaded. Reset the demo and try again.':'Foto demo tidak dapat dimuatkan. Mulakan semula demo dan cuba lagi.',
  // Guide bar
  'Language':'Bahasa',
  'Demo guide':'Panduan demo','Starting the demo guide.':'Memulakan panduan demo.','Step {number}':'Langkah {number}',
  'Show me':'Tunjukkan','Fill example':'Isi contoh','Demo controls':'Kawalan demo','Reset demo':'Mula semula',
  'Use sample photo':'Guna foto contoh','Adding photo...':'Menambah foto...','Advance to inspection date':'Pergi ke tarikh pemeriksaan',
  'Go to 3 days before':'Pergi ke 3 hari sebelum','Go to 2 days after':'Pergi ke 2 hari selepas',
  'Switch to Grounds':'Tukar ke Pasukan Lapangan','Switch to Management':'Tukar ke Pengurusan','Switch to Ecology':'Tukar ke Pasukan Ekologi',
  'Switch role':'Tukar peranan','Grounds':'Pasukan Lapangan','Management':'Pengurusan','Ecology':'Pasukan Ekologi',
  'Demo tools':'Alat demo','Hide guide':'Sembunyikan panduan','Resume guide':'Sambung panduan',
  'The guide is hidden. Open Demo controls to resume it.':'Panduan disembunyikan. Buka “{Demo controls}” untuk menyambungnya.',
  'Demo date: {date}. Everything stays in this browser.':'Tarikh demo: {date}. Semua data kekal dalam pelayar ini.',
  'Open a screen with a Choose photo button first.':'Buka dahulu skrin yang ada butang “{Choose photo}”.',
  'A follow-up inspection is not scheduled yet.':'Pemeriksaan susulan belum dijadualkan.',
  'Clear the demo reports and photos in this browser?':'Padam laporan dan foto demo dalam pelayar ini?',
  'Demo with sample data. The AI result is a fixed example and nothing is really sent.':'Demo dengan data contoh. Keputusan AI ialah contoh tetap dan tiada apa-apa yang benar-benar dihantar.',
  'DEMO ONLY - NOT THE FULL APPLICATION':'DEMO SAHAJA - BUKAN APLIKASI PENUH',
  'This is a frontend walkthrough. The full working app is in the separately submitted repository.':'Ini hanya paparan contoh. Aplikasi penuh yang berfungsi ada dalam repositori yang dihantar secara berasingan.',
  'View full BioGuard repository':'Lihat repositori penuh BioGuard',

  // Guide steps
  'Go back to the sign in screen.':'Kembali ke skrin log masuk.',
  'Click Fill example to enter the demo sign in details.':'Klik “{Fill example}” untuk mengisi maklumat log masuk demo.',
  'Click Sign in.':'Klik “{Sign in}”.',
  'Switch to Grounds to report a plant.':'Tukar ke Pasukan Lapangan untuk melaporkan tumbuhan.',
  'Go back to the photo screen to report a plant.':'Kembali ke skrin foto untuk melaporkan tumbuhan.',
  'Click Use sample photo to add a plant photo.':'Klik “{Use sample photo}” untuk menambah foto tumbuhan.',
  'Click Identify plant to see the example result.':'Klik “{Identify plant}” untuk melihat contoh keputusan.',
  'Identifying the plant. This takes a moment.':'Tumbuhan sedang dikenal pasti. Tunggu sebentar.',
  'The example result is Mimosa pudica. Click Report sighting.':'Contoh keputusan ialah semalu (Mimosa pudica). Klik “{Report sighting}”.',
  'Click Fill example to enter the place and a short note.':'Klik “{Fill example}” untuk mengisi tempat dan nota ringkas.',
  'Click Pin plant location to open the map.':'Klik “{Pin plant location}” untuk membuka peta.',
  'Move the map until the pin is on the plant, then click Use this location.':'Gerakkan peta sehingga pin berada pada tumbuhan, kemudian klik “{Use this location}”.',
  'Click Submit report to send it to Management.':'Klik “{Submit report}” untuk menghantarnya kepada Pengurusan.',
  'Report sent. Switch to Management to review it.':'Laporan telah dihantar. Tukar ke Pengurusan untuk menyemaknya.',
  'Click Reports to see the list.':'Klik “{Reports}” untuk melihat senarai.',
  'Click All to see every report.':'Klik “{All}” untuk melihat semua laporan.',
  'Click report {reference} to open it.':'Klik laporan {reference} untuk membukanya.',
  'This report is closed. Reset the demo to try the full example.':'Laporan ini telah ditutup. Mulakan semula demo untuk mencuba contoh penuh.',
  'Check the plant, then tick the box to confirm it.':'Semak tumbuhan, kemudian tandakan kotak untuk mengesahkannya.',
  'Preparing the example plan. This takes a moment.':'Contoh pelan sedang disediakan. Tunggu sebentar.',
  'Click Fill example to choose the team and date.':'Klik “{Fill example}” untuk memilih pasukan dan tarikh.',
  'Read the plan, then click Assign removal and replanting.':'Baca pelan, kemudian klik “{Assign removal and replanting}”.',
  'Choose the removal and replanting option to continue.':'Pilih pembuangan dan penanaman semula untuk meneruskan.',
  'Job assigned. Switch to Ecology to do the work.':'Tugasan telah diberikan. Tukar ke Pasukan Ekologi untuk membuat kerja.',
  'Click Active to find the job.':'Klik “{Active}” untuk mencari tugasan.',
  'Click Upcoming to find the job.':'Klik “{Upcoming}” untuk mencari tugasan.',
  'Click Open job to see the instructions.':'Klik “{Open job}” untuk melihat arahan.',
  'Click Open job to see the follow-up inspection.':'Klik “{Open job}” untuk melihat pemeriksaan susulan.',
  'Loading the job. This takes a moment.':'Tugasan sedang dimuatkan. Tunggu sebentar.',
  'Go back to the job list.':'Kembali ke senarai tugasan.',
  'Read the instructions, then click Accept job.':'Baca arahan, kemudian klik “{Accept job}”.',
  'Click Accept job to start the follow-up.':'Klik “{Accept job}” untuk memulakan susulan.',
  'Tell Management what is stopping the work, or go back to the job.':'Beritahu Pengurusan apa yang menghalang kerja, atau kembali ke tugasan.',
  'Look around the plant, then choose No more plants found.':'Periksa kawasan sekitar tumbuhan, kemudian pilih “{No more plants found}”.',
  'Click Fill example to add an inspection note.':'Klik “{Fill example}” untuk menambah nota pemeriksaan.',
  'Click Send inspection result.':'Klik “{Send inspection result}”.',
  'Choose Removal and planting done.':'Pilih “{Removal and planting done}”.',
  'Tick Removal completed as instructed.':'Tandakan “{Removal completed as instructed}”.',
  'Click Fill example to add the number planted and a note.':'Klik “{Fill example}” untuk menambah bilangan yang ditanam dan nota.',
  'Click Use sample photo to add the removal photo.':'Klik “{Use sample photo}” untuk menambah foto pembuangan.',
  'Click Use sample photo again to add the planting photo.':'Klik “{Use sample photo}” sekali lagi untuk menambah foto penanaman.',
  'Click Send to Management.':'Klik “{Send to Management}”.',
  'Work sent. Switch to Management to review it.':'Kerja telah dihantar. Tukar ke Pengurusan untuk menyemaknya.',
  'Read the inspection result, then click Fill example.':'Baca hasil pemeriksaan, kemudian klik “{Fill example}”.',
  'Click Mark inspection reviewed.':'Klik “{Mark inspection reviewed}”.',
  'Check the photos and dates, then click Fill example.':'Semak foto dan tarikh, kemudian klik “{Fill example}”.',
  'Click Approve and schedule inspection.':'Klik “{Approve and schedule inspection}”.',
  'Switch to Ecology for the follow-up inspection.':'Tukar ke Pasukan Ekologi untuk pemeriksaan susulan.',
  'Work approved. Switch to Grounds to see the message.':'Kerja diluluskan. Tukar ke Pasukan Lapangan untuk melihat mesej.',
  'This message is for the reporter. Click See my report.':'Mesej ini untuk pelapor. Klik “{See my report}”.',
  'Go back to the first screen to see the message.':'Kembali ke skrin pertama untuk melihat mesej.',
  'Click Change photo to go back to the message.':'Klik “{Change photo}” untuk kembali ke mesej.',
  'Loading the message. This takes a moment.':'Mesej sedang dimuatkan. Tunggu sebentar.',
  'A reminder shows 3 days before the visit. Click Go to 3 days before.':'Peringatan dipaparkan 3 hari sebelum lawatan. Klik “{Go to 3 days before}”.',
  'This is the visit reminder. Click Advance to inspection date.':'Ini peringatan lawatan. Klik “{Advance to inspection date}”.',
  'The visit is overdue. Click Advance to inspection date to go back.':'Lawatan sudah lewat. Klik “{Advance to inspection date}” untuk kembali.',
  'Choose Not observed. The plant has not grown back.':'Pilih “{Not observed}”. Tumbuhan itu tidak tumbuh semula.',
  'Choose Healthy for the replacement plants.':'Pilih “{Healthy}” untuk tumbuhan gantian.',
  'Choose No. There are no other invasive plants nearby.':'Pilih “{No}”. Tiada tumbuhan invasif lain berdekatan.',
  'Click Fill example to add a visit note.':'Klik “{Fill example}” untuk menambah nota lawatan.',
  'Click Use sample photo to add a photo of the site.':'Klik “{Use sample photo}” untuk menambah foto tapak.',
  'Follow-up sent. Switch to Management to review it.':'Susulan telah dihantar. Tukar ke Pengurusan untuk menyemaknya.',
  'Check the photo and findings, then click Fill example.':'Semak foto dan hasil pemeriksaan, kemudian klik “{Fill example}”.',
  'Click Approve and close to finish the case.':'Klik “{Approve and close}” untuk menamatkan kes.',
  'Case closed. Switch to Management for the report.':'Kes telah ditutup. Tukar ke Pengurusan untuk mendapatkan laporan.',
  'Click Download case report (PDF).':'Klik “{Download case report (PDF)}”.',
  'You finished the demo. Reset it to start again.':'Anda telah menamatkan demo. Klik “{Reset demo}” untuk bermula semula.',
  'Reset the demo to start the example again.':'Klik “{Reset demo}” untuk memulakan contoh sekali lagi.',

  // Updates
  'Good news! The plant you reported has been removed.':'Berita baik! Tumbuhan yang anda laporkan telah dibuang.',
  'Management assigned the removal and replanting.':'Pengurusan telah menugaskan pembuangan dan penanaman semula.',
  'Management asked for more information.':'Pengurusan meminta maklumat lanjut.',
  'Management closed the report. No work is needed.':'Pengurusan telah menutup laporan. Tiada kerja diperlukan.',
  'Grounds staff reported a plant.':'Pasukan Lapangan melaporkan tumbuhan.',
  'The Ecology team accepted the job.':'Pasukan Ekologi telah menerima tugasan.',
  'The Ecology team reported a problem.':'Pasukan Ekologi melaporkan masalah.',
  'The Ecology team started the job.':'Pasukan Ekologi telah memulakan tugasan.',
  'The Ecology team sent the inspection result.':'Pasukan Ekologi telah menghantar hasil pemeriksaan.',
  'Management reviewed the inspection result.':'Pengurusan telah menyemak hasil pemeriksaan.',
  'The Ecology team sent the follow-up findings.':'Pasukan Ekologi telah menghantar hasil pemeriksaan susulan.',
  'The Ecology team sent the removal and replanting record.':'Pasukan Ekologi telah menghantar rekod pembuangan dan penanaman semula.',
  'Management approved the follow-up and closed the case.':'Pengurusan telah meluluskan susulan dan menutup kes.',
  'Management approved the work and scheduled a follow-up inspection.':'Pengurusan telah meluluskan kerja dan menjadualkan pemeriksaan susulan.',
  'Management approved the work.':'Pengurusan telah meluluskan kerja.',
  'Management asked for changes.':'Pengurusan meminta perubahan.',
  'Management changed the job instructions.':'Pengurusan telah mengubah arahan tugasan.',
  'The report was updated.':'Laporan telah dikemas kini.',

  // Messages when something cannot be done
  'Use grounds, management or ecology with password 123.':'Guna grounds, management atau ecology dengan kata laluan 123.',
  'Demo passwords are always 123, so they cannot be changed here.':'Kata laluan demo sentiasa 123, jadi tidak boleh ditukar di sini.',
  'Staff and backup changes are turned off in this demo.':'Perubahan kakitangan dan sandaran dimatikan dalam demo ini.',
  'Sign in to the demo.':'Log masuk ke demo.',
  'This demo report could not be found.':'Laporan demo ini tidak dijumpai.',
  'This photo could not be found.':'Foto ini tidak dijumpai.',
  'Switch to Management to do this.':'Tukar ke Pengurusan untuk melakukan ini.',
  'This demo job could not be found.':'Tugasan demo ini tidak dijumpai.',
  'This visit opens on {date}. Open Demo controls and choose Advance to inspection date.':'Lawatan ini dibuka pada {date}. Buka “{Demo controls}” dan pilih “{Advance to inspection date}”.',
  'The inspection date must match the scheduled date.':'Tarikh pemeriksaan mesti sama dengan tarikh yang dijadualkan.',
  'Review the inspection result above before approving restoration.':'Semak hasil pemeriksaan di atas sebelum meluluskan kerja pemulihan.',
  'Finish replanting before approval.':'Selesaikan penanaman semula sebelum kelulusan.',
  'Assign corrective work for findings that need further action.':'Berikan tugasan pembetulan untuk hasil pemeriksaan yang memerlukan tindakan lanjut.',
  'This action is not part of the demo.':'Tindakan ini bukan sebahagian daripada demo.',
  'The demo has run out of space in this browser. Choose Reset demo to continue.':'Demo telah kehabisan ruang dalam pelayar ini. Pilih “{Reset demo}” untuk meneruskan.',
  'The demo could not finish this step. Try again, or choose Reset demo.':'Demo tidak dapat menyelesaikan langkah ini. Cuba lagi, atau pilih “{Reset demo}”.',
 };
 // Example text that ends up in the demo reports. It is saved in English and shown in the chosen language.
 const examples={
  'Inspect vegetation around the reported Mimosa pudica, including vegetated path edges in the highlighted block where present. Photograph and pin additional suspected plants; record none if no additional plants are observed. Example wording only.':'Periksa tumbuhan di sekitar Mimosa pudica yang dilaporkan, termasuk tepi laluan yang ditumbuhi tumbuhan di dalam blok yang ditandakan, jika ada. Ambil foto dan letakkan pin bagi tumbuhan lain yang disyaki. Jika tiada tumbuhan lain, catatkan tiada. Ini contoh ayat sahaja.',
  'Spread mainly by seeds clinging to humans and animals.':'Merebak terutamanya melalui biji benih yang melekat pada manusia dan haiwan.',
  'Reported block':'Blok yang dilaporkan',
  '1. Ecology checks the management-confirmed plant and site conditions.\n2. Follow the site-approved removal and disposal method, taking care to prevent seed movement.\n3. Record the removal date and an after-removal photo.\nIllustrative demo plan; this is not field treatment advice.':'1. Pasukan Ekologi menyemak tumbuhan yang disahkan oleh Pengurusan dan keadaan tapak.\n2. Ikut kaedah pembuangan dan pelupusan yang diluluskan untuk tapak ini. Pastikan biji benih tidak tersebar.\n3. Rekodkan tarikh pembuangan dan ambil foto selepas pembuangan.\nIni pelan contoh untuk demo, bukan nasihat rawatan di lapangan.',
  'Site-approved native groundcover (demo placeholder)':'Tumbuhan asli penutup tanah yang diluluskan untuk tapak ini (contoh demo)',
  '1. Ecology confirms a suitable locally approved replacement against the actual light, soil and moisture conditions.\n2. Prepare the cleared site and plant using the approved nursery guidance.\n3. Record species, quantity, planting date and a current photo.\nIllustrative demo plan; replacement selection requires site review.':'1. Pasukan Ekologi mengesahkan tumbuhan gantian yang diluluskan dan sesuai dengan cahaya, tanah dan kelembapan sebenar di tapak.\n2. Sediakan tapak yang telah dibersihkan dan tanam mengikut panduan tapak semaian yang diluluskan.\n3. Rekodkan spesies, bilangan, tarikh penanaman dan foto terkini.\nIni pelan contoh untuk demo. Pemilihan tumbuhan gantian memerlukan semakan tapak.',
  'Example note: remove the reviewed invasive plant, complete approved replacement planting and retain evidence. A follow-up is scheduled after Management accepts completed restoration.':'Contoh nota: buang tumbuhan invasif yang telah disemak, tanam tumbuhan gantian yang diluluskan dan simpan bukti. Susulan dijadualkan selepas Pengurusan menerima kerja yang siap.',
  'This is a fixed example plan. No live AI or research was used.':'Ini pelan contoh yang tetap. Tiada AI atau penyelidikan sebenar digunakan.',
  'Prewritten example':'Contoh sedia ditulis','Prewritten demonstration':'Demo sedia ditulis',
  'Follow-up: check invasive regrowth and replacement planting. Send photos and findings to Management.':'Susulan: periksa sama ada tumbuhan invasif tumbuh semula dan lihat keadaan tumbuhan gantian. Hantar foto dan hasil pemeriksaan kepada Pengurusan.',
  'Path is flooded today. We need a new visit date.':'Laluan ditenggelami air hari ini. Kami perlukan tarikh lawatan baharu.',
  'Inspection is complete. No extra plants to assign.':'Pemeriksaan selesai. Tiada tumbuhan tambahan untuk ditugaskan.',
  'No regrowth and healthy replacements. Ready to close.':'Tidak tumbuh semula dan tumbuhan gantian sihat. Sedia untuk ditutup.',
  'Photos and dates match the approved plan.':'Foto dan tarikh sepadan dengan pelan yang diluluskan.',
  'No regrowth. All three replacement plants have new leaves.':'Tidak tumbuh semula. Ketiga-tiga tumbuhan gantian mempunyai daun baharu.',
  'Removed the whole plant with roots. Planted three replacements.':'Seluruh tumbuhan telah dibuang bersama akarnya. Tiga tumbuhan gantian telah ditanam.',
  'More plants found beside the path. Each one is pinned below.':'Lebih banyak tumbuhan dijumpai di tepi laluan. Setiap satu ditandakan dengan pin di bawah.',
  'Checked both path edges in the marked block. No other plants seen.':'Kedua-dua tepi laluan dalam blok yang ditandakan telah diperiksa. Tiada tumbuhan lain kelihatan.',
  'Growing along the path edge, close to the mall walkway.':'Tumbuh di sepanjang tepi laluan, dekat dengan laluan pejalan kaki pusat beli-belah.',
 };
 const malay=new Map(Object.entries({...words,...examples}));
 // The screens join lines when they tidy a plan, so spaces and line breaks do not count here.
 const tidy=text=>text.trim().replace(/\s+/g,' ');
 const toMalay=new Map(Object.entries(examples).map(([english,text])=>[tidy(english),text]));
 const toEnglish=new Map(Object.entries(examples).map(([english,text])=>[tidy(text),english]));

 const saved=()=>{try{return localStorage.getItem(KEY);}catch{return null;}};
 // The app decides once the page has loaded. Until then the saved choice stops the bar flashing in English.
 function language(){const app=window.BioGuardLanguage;return (app?.language==='ms'||(document.readyState!=='complete'&&saved()==='ms'))?'ms':'en';}
 /** The words the app itself shows for one of its labels. */
 const label=english=>window.BioGuardLanguage?.t?.(english)??english;
 function demoT(english,values={}){
  const text=language()==='ms'?malay.get(english)??english:english;
  return text.replace(/\{([^{}]+)\}/g,(whole,name)=>Object.hasOwn(values,name)?String(values[name]):malay.get(name)??label(name));
 }
 /** Example text on its way to the screen. Anything a person typed comes back unchanged. */
 const showExample=text=>language()==='ms'?toMalay.get(tidy(text))??text:text;
 /** Example text on its way into the saved report. */
 const saveExample=text=>toEnglish.get(tidy(text))??text;
 window.BioGuardDemoLanguage={get language(){return language();},demoT,label,showExample,saveExample};

 const changed=()=>window.dispatchEvent(new Event('bioguard:demo-language'));
 new MutationObserver(changed).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 window.addEventListener('bioguard:language',changed);window.addEventListener('load',changed);
})();
