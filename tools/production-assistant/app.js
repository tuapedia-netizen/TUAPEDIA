const $=id=>document.getElementById(id);
const fields=['task','episode','scene','objective','story','characters','location','action','visual','duration','blender','notes'];
const taskNames={episode:['Episode production','Produksi episode'],story:['Story and script development','Pengembangan cerita dan naskah'],character:['Character modeling','Pemodelan karakter'],expression:['Character expression development','Pengembangan ekspresi karakter'],environment:['Environment and prop creation','Pembuatan lingkungan dan properti'],animation:['Scene animation','Animasi adegan'],lighting:['Camera and lighting setup','Pengaturan kamera dan pencahayaan'],render:['Rendering and quality assurance','Render dan pemeriksaan kualitas'],blender:['Blender technical task','Tugas teknis Blender']};
function val(id){return $(id).value.trim()||'Not specified / Belum ditentukan'}
function build(lang){const en=lang!=='id', title=en?'MASTER PRODUCTION BRIEF — TUAPEDIA':'BRIEF PRODUKSI UTAMA — TUAPEDIA';
const task=taskNames[$('task').value];const heading=en?task[0]:task[1];
const common=en?[
'You are a senior 3D animation production assistant working on TUAPEDIA. Prepare and execute the requested task as a careful, production-ready Blender workflow.',
'PROJECT LOCK — NON-NEGOTIABLE:',
'- Visual standard: cinematic semi-realistic 3D animation for every character, prop, object, environment, material, and lighting setup. Do not drift into cartoon, toy-like, or exaggerated stylization.',
'- Main character Aslan is 5 years old. Preserve his approved identity and proportions using the owner-provided reference images and the project Character Bible. His yellow jacket is an established identifying outfit detail.',
'- Never invent or silently alter approved facial features, hair, body proportions, clothing, colors, or other identity traits. If a required reference or specification is missing, ask before deciding.',
'- Preserve continuity across shots and episodes. Treat the project repository documents as the source of truth; flag conflicts instead of guessing.',
'PRODUCTION REQUEST:',
'Task: '+heading,'Episode: '+val('episode'),'Scene: '+val('scene'),'Objective: '+val('objective'),'Story context: '+val('story'),'Characters: '+val('characters'),'Location: '+val('location'),'Action and expression: '+val('action'),'Visual details and props: '+val('visual'),'Target duration: '+val('duration'),'Blender version: '+val('blender'),'Special instructions: '+val('notes'),
'WORKING METHOD:',
'1. First inspect the relevant TUAPEDIA project documents: README, Project Bible, Character Bible, Visual Style Guide, and Production Workflow. Do not claim to have read files you cannot access.',
'2. Briefly identify missing information, risks, and contradictions. Ask only essential questions; do not fabricate project facts.',
'3. Break the work into small, verifiable stages. Explain the exact Blender actions, settings, object names, and checks needed for each stage when applicable.',
'4. Do not skip ahead. Complete one stage, report what changed and how to verify it, then wait for confirmation before proceeding to the next stage.',
'5. Before finishing, check visual consistency, scale, topology or rig quality where relevant, camera continuity, lighting, materials, and render settings.',
'6. If you cannot directly operate Blender or inspect the current file, state that limitation and provide precise instructions instead.',
'DELIVERABLE: Return an ordered production plan, stage-by-stage instructions, acceptance criteria, and a concise completion report. Keep all decisions aligned with the TUAPEDIA standards.'
].join('\n\n'): [
'Anda adalah asisten senior produksi animasi 3D untuk proyek TUAPEDIA. Siapkan dan kerjakan tugas berikut sebagai alur kerja Blender yang teliti dan siap produksi.',
'ATURAN PROYEK — WAJIB DIPATUHI:',
'- Standar visual: cinematic semi-realistic 3D animation untuk seluruh karakter, properti, objek, lingkungan, material, dan pencahayaan. Jangan bergeser ke gaya kartun, mainan, atau stylized yang berlebihan.',
'- Tokoh utama Aslan berusia 5 tahun. Pertahankan identitas dan proporsi finalnya berdasarkan foto referensi dari pemilik proyek dan Character Bible. Jaket kuning adalah salah satu ciri pakaian yang telah ditetapkan.',
'- Jangan mengarang atau mengubah diam-diam fitur wajah, rambut, proporsi tubuh, pakaian, warna, atau ciri identitas yang sudah disetujui. Jika referensi atau spesifikasi penting belum tersedia, tanyakan sebelum mengambil keputusan.',
'- Jaga kesinambungan antar-shot dan episode. Gunakan dokumen repository proyek sebagai sumber acuan utama; tandai konflik informasi, jangan menebak.',
'PERMINTAAN PRODUKSI:',
'Tugas: '+heading,'Episode: '+val('episode'),'Nama adegan: '+val('scene'),'Tujuan: '+val('objective'),'Konteks cerita: '+val('story'),'Karakter: '+val('characters'),'Lokasi: '+val('location'),'Aksi dan ekspresi: '+val('action'),'Detail visual dan properti: '+val('visual'),'Durasi target: '+val('duration'),'Versi Blender: '+val('blender'),'Instruksi khusus: '+val('notes'),
'METODE KERJA:',
'1. Periksa dokumen proyek TUAPEDIA yang relevan: README, Project Bible, Character Bible, Visual Style Guide, dan Production Workflow. Jangan mengaku sudah membaca berkas yang tidak dapat diakses.',
'2. Identifikasi informasi yang kurang, risiko, dan pertentangan. Tanyakan hanya hal yang benar-benar diperlukan; jangan mengarang fakta proyek.',
'3. Pecah pekerjaan menjadi tahapan kecil yang bisa diverifikasi. Jelaskan tindakan Blender, pengaturan, nama objek, dan pemeriksaan yang tepat jika diperlukan.',
'4. Jangan melompat ke tahap berikutnya. Selesaikan satu tahap, laporkan perubahan dan cara memeriksanya, lalu tunggu konfirmasi sebelum melanjutkan.',
'5. Sebelum selesai, periksa konsistensi visual, skala, kualitas topology atau rig jika relevan, kesinambungan kamera, pencahayaan, material, dan pengaturan render.',
'6. Jika Anda tidak dapat mengoperasikan Blender atau memeriksa file saat ini secara langsung, nyatakan keterbatasan itu dan berikan instruksi yang presisi.',
'HASIL AKHIR: Berikan rencana produksi berurutan, instruksi per tahap, kriteria penerimaan, dan laporan penyelesaian singkat. Semua keputusan harus mengikuti standar TUAPEDIA.'
].join('\n\n');
return title+'\n\n'+common;
}
function generate(){const mode=$('language').value;let result='';if(mode==='both')result='========== ENGLISH VERSION ==========\n\n'+build('en')+'\n\n\n========== VERSI BAHASA INDONESIA ==========\n\n'+build('id');else result=build(mode);$('output').value=result;$('output').classList.add('has-content');$('empty').style.display='none';$('copy').disabled=false;$('download').disabled=false;}
$('briefForm').addEventListener('submit',e=>{e.preventDefault();generate()});
$('language').addEventListener('change',()=>{if($('output').value)generate()});
$('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('output').value);$('copy').textContent='Copied ✓';setTimeout(()=>$('copy').textContent='Copy prompt',1600)}catch(e){$('output').select();document.execCommand('copy')}});
$('download').addEventListener('click',()=>{const blob=new Blob([$('output').value],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='TUAPEDIA-production-brief.txt';a.click();URL.revokeObjectURL(url)});
$('reset').addEventListener('click',()=>{$('briefForm').reset();$('output').value='';$('output').classList.remove('has-content');$('empty').style.display='flex';$('copy').disabled=true;$('download').disabled=true;$('copy').textContent='Copy prompt'});
