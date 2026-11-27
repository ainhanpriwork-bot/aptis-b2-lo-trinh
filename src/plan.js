/* ============ LỘ TRÌNH 84 NGÀY — CHỈ DÙNG TÀI LIỆU NGƯỜI HỌC CUNG CẤP ============
 Nguồn: ngân hàng Listening Part 1 (ảnh), Speaking Part 1 Real Tests (docx),
 Tổng hợp đề Viết + Khoanh vùng trọng điểm (docx), file Excel của cô (Listening/Reading Update, Listening Trọng Điểm). */
/*__LIS1__*/
const L1LABEL = i => LIS1[i][3] || ('câu ' + (i+1));
const L1OK = LIS1.map((x,i)=>i).filter(i=>LIS1[i][2]>=0);
const weekOf = n => Math.ceil(n/7), dowOf = n => (n-1)%7;
const TAGN = {lis:'NGHE', read:'ĐỌC', write:'VIẾT', speak:'NÓI', rev:'ÔN', voc:'TỪ VỰNG'};
const sid = (n,i) => `d${n}s${i}`;
let quiz = store.get('quiz', {}); const saveQuiz = () => store.set('quiz', quiz);
let l1w = store.get('l1w', {});
const PASS = 0.8;
const shuffle = a => { a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const pick = (a,k) => shuffle(a).slice(0,k);
function esc(s){ return String(s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }

/* ---------- đề Viết: tách Part 1–4 từ bộ đề ---------- */
const PRIO = PROMPTS.filter(p=>p.rank>=0), NONPRIO = PROMPTS.filter(p=>p.rank<0);
function part4Of(p){
  const m = p.body.match(/(?:part|task)\s*4[^\n]*\n(?:[^\p{L}\n]*\n)?(?:[^\p{L}\n]*phiên bản[^\n]*\n)?([\s\S]*?)(?=\n[^\p{L}\n]*phiên bản|$)/iu);
  return (m ? m[1] : '').replace(/^[\s(]*\)?\s*/,'').trim();
}
function partsOf(p){
  const chunks = p.body.split(/\n[^\p{L}\n]*(?:phiên bản|version)\s*\d[^\n]*\n/iu);
  const first = chunks.find(c=>/(?:part|task)\s*1/i.test(c)) || p.body;
  const idx = []; const re = /(?:part|task)\s*([1-4])\s*[:.]?/gi; let m;
  while ((m = re.exec(first))) { const k=+m[1]; if (!idx.some(x=>x.k===k)) idx.push({k, s:m.index, e:m.index+m[0].length}); }
  idx.sort((a,b)=>a.s-b.s);
  const out = {}; idx.forEach((x,j)=>{ out[x.k] = first.slice(x.e, j+1<idx.length ? idx[j+1].s : first.length).trim(); });
  const p4 = part4Of(p); if (p4.length > 20) out[4] = p4;
  return out;
}
// Yêu cầu số chữ lấy từ chính đề bài trong tài liệu (1–5 words / 20–30 words / 30–40 words per answer / 50 words / 120–150 words)
const WREQ = {1:[5,25,'Part 1: trả lời 5 tin nhắn, mỗi câu 1–5 từ'], 2:[20,30,'Part 2: điền form, viết câu, 20–30 từ'], 3:[90,120,'Part 3: trả lời 3 câu trong chat room, 30–40 từ mỗi câu'], 41:[40,60,'Part 4.1: email cho bạn (khoảng 50 từ)'], 42:[120,150,'Part 4.2: email cho quản lý câu lạc bộ (120–150 từ)']};
const PLBL = {'12':'Part 1–2', '3':'Part 3', '4':'Part 4', 'full':'Part 1–4'};
const PMIN = {'12':25, '3':30, '4':45, 'full':50};

/* ---------- ghép lịch 84 ngày ---------- */
const MOCK = new Set([73,76,80,83]);
const STUDY = []; for (let n=1;n<=84;n++) if (dowOf(n)<6) STUDY.push(n);   // 72 ngày học
const NEWN = 36;                                                             // tuần 1–6: ngày nào cũng có câu mới của cả 4 part
const NEWDAYS = STUDY.slice(0, NEWN);
const spread = N => { const m = {}; for (let i=0;i<N;i++) m[NEWDAYS[Math.min(NEWN-1, Math.round(i*NEWN/N))]] = (m[NEWDAYS[Math.min(NEWN-1, Math.round(i*NEWN/N))]]||[]).concat(i); return m; };
const L1STUDY = NEWDAYS;
const L1CHUNK = {}; L1STUDY.forEach((n,k)=>{ L1CHUNK[n] = L1OK.slice(Math.round(k*L1OK.length/NEWN), Math.round((k+1)*L1OK.length/NEWN)); });
const l1Learned = n => L1STUDY.filter(d=>d<=n).flatMap(d=>L1CHUNK[d]);
const L2NEW = spread(LIS2.length), L3NEW = spread(LIS3.length), L4NEW = spread(LIS4.length), L4BNEW = spread(LIS4B.length);
const SPLEARN = {}; STUDY.slice(0, SPEAK1.length).forEach((n,k)=>SPLEARN[n]=k);
const spLearned = n => Object.keys(SPLEARN).filter(d=>+d<=n).map(d=>SPLEARN[d]);
const READNOTE = '“Read phải dịch thật kĩ và nhớ nội dung các part để ôn tập vì đi thi hiện nay paraphrase rất nhiều.”';
const L4DAY = {}, L4BDAY = {};
const keyFirst = arr => arr.map((x,i)=>i).sort((a,b)=>(arr[b].key?1:0)-(arr[a].key?1:0) || a-b);
const SP2ORD = keyFirst(SP2), SP3ORD = keyFirst(SP3);
const SP4ITEMS = [...SP4.groups.map((g,i)=>({kind:'g', i, title:g.title})), ...SP4.odd.map((o,i)=>({kind:'o', i, title:o.title}))];
const SP2NEW = spread(SP2.length), SP3NEW = spread(SP3.length), SP4NEW = spread(SP4ITEMS.length);
const spxLearned = (map, ord, n) => NEWDAYS.filter(d=>d<=n && map[d]).flatMap(d=>map[d].map(i=>ord ? ord[i] : i));

const DAYS = [];
(function build(){
  let mockI = 0, p2 = 8;
  STUDY.forEach((n,k)=>{
    const w = weekOf(n), d = dowOf(n), D = {n, review:false, mock:MOCK.has(n), s:[], files:[]};
    // Writing
    if (D.mock){ D.wr = {p:PRIO[mockI++], part:'full', pass:3}; }
    else if (k<12)  D.wr = {p:NONPRIO[k], part:'12'};
    else if (k<24)  D.wr = {p:NONPRIO[(k-12)%NONPRIO.length], part:'3'};
    else if (k<36)  D.wr = {p:NONPRIO[(k-24+2)%NONPRIO.length], part:'4'};
    else if (k<48)  D.wr = {p:PRIO[k-36], part:'full', pass:1};
    else if (k<52)  D.wr = {p:PRIO[12+(k-48)], part:'full', pass:1};
    else if (k<60)  D.wr = {p:PRIO[k-52], part:'full', pass:2};
    else            D.wr = {p:PRIO[p2++ % PRIO.length], part:'full', pass:2};
    // Listening: câu mới của cả 4 part (tuần 1–6)
    D.l1 = L1CHUNK[n] || null;
    if (L2NEW[n]) D.l2 = L2NEW[n][0];
    if (L3NEW[n]) D.l3 = L3NEW[n][0];
    if (L4NEW[n]) { D.l4 = L4NEW[n][0]; L4DAY[D.l4] = n; }
    if (L4BNEW[n]) { D.l4b = L4BNEW[n][0]; L4BDAY[D.l4b] = n; }
    const fresh = [];
    if (D.l1) fresh.push(`Part 1: ${D.l1.length} câu`);
    if (D.l2!==undefined) fresh.push(`Part 2: chủ đề “${esc(LIS2[D.l2].topic)}”`);
    if (D.l3!==undefined) fresh.push(`Part 3: chủ đề “${esc(LIS3[D.l3].topic)}”`);
    if (D.l4!==undefined) fresh.push(`Part 4: topic “${esc(LIS4[D.l4][0])}”`);
    if (D.l4b!==undefined) fresh.push(`Part 4: topic “${esc(LIS4B[D.l4b][0])}” (trắc nghiệm)`);
    if (fresh.length) D.s.push(['lis', 15+5*fresh.length, `<b>Listening · câu mới hôm nay</b>: ${fresh.join(' · ')}. Đọc ở các mục bên dưới, dịch kĩ và nhớ đáp án đúng.`]);
    if (!D.mock) D.s.push(['lis', fresh.length?15:25, `<b>Ôn Listening Part 1–4</b>: bài test có câu cũ của cả 4 part (${fresh.length?'6':'15'} câu Part 1, 1 chủ đề Part 2, 1 chủ đề Part 3, 2 topic Part 4), câu từng sai được ưu tiên.`]);
    // File của cô: Listening 4 part + Reading 4 part mỗi ngày
    if (D.mock){
      D.s.push(['lis',40,'<b>THI THỬ Listening</b>: làm đủ 4 part trong <b>file Trọng Điểm</b>. Đối chiếu đáp án (key) trong file và xem lại câu sai.']);
      D.s.push(['read',35,`<b>THI THỬ Reading</b>: làm đủ 4 part trong <b>file Reading Update</b>. ${READNOTE}`]);
      D.files = [['Listening file Trọng Điểm (4 part)',0],['Reading Update (4 part)',0]];
    } else {
      const file = (w>=4 && k%2===1) ? 'file Listening Trọng Điểm' : 'file Listening Update';
      const st = ['lis',35,`Làm <b>Listening Part 1–4</b> trong ${file}. Đối chiếu đáp án (key) trong file và xem lại câu sai.`]; st.lisfile = true; D.s.push(st);
      D.s.push(['read',35,`Làm <b>Reading Part 1–4</b> trong file Reading Update. Ghi chú trong tài liệu: ${READNOTE}`]);
      const lf = [`Listening Part 1–4 · ${file}`, 0]; lf.lis = true;
      D.files = [lf, ['Reading Part 1 · file Reading Update',0], ['Reading Part 2 · file Reading Update',0], ['Reading Part 3 · file Reading Update',0], ['Reading Part 4 · file Reading Update',0]];
    }
    // Speaking Part 1
    if (SPLEARN[n]!==undefined){ D.sp = SPLEARN[n]; D.s.push(['speak',20,`<b>Speaking Part 1 · câu ${D.sp+1}</b>: “${esc(SPEAK1[D.sp].q)}”. Đọc bài mẫu trong tài liệu (mục bên dưới), thay thông tin bằng của bạn, nói to 30 giây và ghi âm.`]); }
    else D.s.push(['speak',15, D.mock ? '<b>THI THỬ Speaking Part 1</b>: 4 câu ngẫu nhiên trong bài test, mỗi câu 30 giây.' : '<b>Ôn Speaking Part 1</b>: 2 câu ngẫu nhiên trong bài test, mỗi câu 30 giây.']);
    // Speaking Part 2, 3, 4: đề mới (tuần 1–6)
    D.sp2 = (SP2NEW[n]||[]).map(i=>SP2ORD[i]); D.sp3 = (SP3NEW[n]||[]).map(i=>SP3ORD[i]); D.sp4 = SP4NEW[n]||[];
    const spNew = [...D.sp2.map(i=>`Part 2 “${esc(SP2[i].title)}”${SP2[i].key?' ★':''}`), ...D.sp3.map(i=>`Part 3 “${esc(SP3[i].title)}”${SP3[i].key?' ★':''}`), ...D.sp4.map(i=>`Part 4 “${esc(SP4ITEMS[i].title)}”`)];
    if (spNew.length) D.s.push(['speak', 10*spNew.length+5, `<b>Speaking · đề mới hôm nay</b>: ${spNew.join(' · ')}. Xem ảnh, đọc bài mẫu ở mục bên dưới, áp dụng form trong tab Nói, rồi nói to và bấm giờ.`]);
    else if (!D.mock) D.s.push(['speak', 20, '<b>Ôn Speaking Part 2–4</b>: bài test có 1 đề Part 2, 1 đề Part 3 và 1 đề Part 4 đã học, nói to theo form và bấm giờ.']);
    // Writing step
    const wr = D.wr;
    D.s.push(['write',PMIN[wr.part], `${D.mock?'<b>THI THỬ Writing</b>: ':''}Viết đề <b>${esc(wr.p.title)}${wr.p.rank>=0?' ★':''}</b> · ${PLBL[wr.part]}${wr.pass?` (lần ${wr.pass})`:''}. Đề bài và ô viết nằm trong bài test, có đếm chữ theo yêu cầu của đề.`]);
    D.t = D.mock ? `THI THỬ · ${wr.p.title}` : `${wr.p.title} ${PLBL[wr.part]} · Listening P1–4 ${fresh.length?'(câu mới + ôn)':'(ôn)'} · Reading P1–4 · Speaking P1–4`;
    DAYS[n] = D;
  });
  for (let n=7;n<=84;n+=7){
    DAYS[n] = {n, review:true, files:[], t: n===84 ? 'Ôn tập cuối' : `Ôn tập tuần ${n/7}`,
      s:[['lis',30,'<b>Ôn Listening Part 1</b>: bài test có 15 câu ngẫu nhiên trong các câu đã học, ưu tiên câu từng sai. Mở tab Listening để xem lại câu sai.'],
         ['lis',15,'<b>Ôn Listening Part 2</b>: bài test có 1 chủ đề ngẫu nhiên trong các chủ đề đã học. Đọc lại lời thoại ở tab Listening nếu sai.'],
         ['lis',15,'<b>Ôn Listening Part 3</b>: bài test có 1 chủ đề ngẫu nhiên trong các chủ đề đã học (chọn Man / Woman / Both).'],
         ['lis',10,'<b>Ôn Listening Part 4</b>: bài test có 2 topic trắc nghiệm ngẫu nhiên trong các topic đã học.'],
         ['read',35,`<b>Ôn Reading Part 1–4</b>: đọc lại bản dịch các bài trong file Reading Update của tuần. ${READNOTE}`],
         ['speak',20,'<b>Ôn Speaking Part 1</b>: 3 câu ngẫu nhiên trong các câu đã học, mỗi câu 30 giây, ghi âm và nghe lại.'],
         ['speak',25,'<b>Ôn Speaking Part 2–4</b>: bài test có 1 đề mỗi part trong các đề đã học, nói to theo form trong tab Nói.'],
         ['write',30,'Đọc lại các bài viết trong tuần (ở mục Bài test của từng ngày), đối chiếu với yêu cầu số chữ của từng part.']]};
  }
})();

/* ---------- 17 bộ đề Listening online (trang của tác giả @hoangkien — chỉ liên kết, không sao chép nội dung) ---------- */
const WEB = 'https://hoangkienaptispro.netlify.app/';
const WEBSETS = [17,17,17,17,17,17,17,17,17,17,17,17,17,17,28,17,16];   // số câu mỗi đề, theo danh sách trên trang
const webLink = txt => `<a href="${WEB}" target="_blank" rel="noopener noreferrer">${txt}</a>`;
const WEBDAY = {};
STUDY.filter(n=>n>=22 && (dowOf(n)===0||dowOf(n)===4) && !MOCK.has(n)).slice(0, WEBSETS.length).forEach((n,k)=>{
  WEBDAY[k+1] = n; const D = DAYS[n]; D.web = k+1;
  D.s.splice(1, 0, ['lis',25,`<b>Listening Part 1 + Part 4 · Aptis Đề ${k+1}</b>: mở ${webLink('trang Ôn luyện Aptis Listening')}, chọn “Aptis Đề ${k+1}”, chỉ làm <b>Part 1 (câu 1–13)</b> và <b>Part 4 (câu 16–17)</b>. Trang online tự chấm điểm, hãy xem lại các câu sai ngay trên trang đó.`]);
  D.s = D.s.filter(x=>!x.lisfile); D.files = D.files.filter(f=>!f.lis);
  D.t += ` · Đề online ${k+1}`;
});
MOCK.forEach(n=>{ DAYS[n].s.splice(1, 0, ['lis',10,`Xem lại trên ${webLink('trang Ôn luyện Aptis Listening')}: chọn bộ lọc <b>Câu sai</b>, làm lại các câu Part 1 và Part 4 đã sai ở các đề trước.`]); });
// Part 1 = câu 1–13, Part 4 = câu 16–17 (theo file của cô). Đề có số câu khác 17 thì không đặt điểm tối đa.
const WEBPART = k => WEBSETS[k-1]===17 ? {p1:13, p4:2} : {p1:0, p4:0};
const webKey = (k,p) => `web:${k}:${p}`;

/* ---------- Từ vựng: gắn chủ đề với đề của từng ngày (tuần 1–6), mỗi ngày tối đa 2 chủ đề mới ---------- */
const VOCDAY = {};
(function(){
  const left = new Set(VOCAB.map((_,i)=>i));
  const textOf = D => [D.wr&&D.wr.p.title, ...(D.sp2||[]).map(i=>SP2[i].title), ...(D.sp3||[]).map(i=>SP3[i].title), ...(D.sp4||[]).map(i=>SP4ITEMS[i].title),
    D.l2!==undefined&&LIS2[D.l2].topic, D.l3!==undefined&&LIS3[D.l3].topic, D.l4!==undefined&&LIS4[D.l4][0], D.l4b!==undefined&&LIS4B[D.l4b][0]].filter(Boolean).join(' | ');
  const days = STUDY.filter(n=>!MOCK.has(n));
  for (const n of days){
    if (!left.size) break;
    const D = DAYS[n], txt = textOf(D);
    let pickd = [...left].filter(si=>VOCAB[si].kw.test(txt)).slice(0,2);
    if (!pickd.length) pickd = [[...left][0]];
    pickd.forEach(si=>{ left.delete(si); VOCDAY[si] = n; });
    D.voc = pickd;
    D.s.splice(1, 0, ['voc', 8*pickd.length+5, `<b>Từ vựng · chủ đề ${pickd.map(si=>'“'+esc(VOCAB[si].name)+'”').join(', ')}</b> (${pickd.length*15} từ) ở mục bên dưới: bấm 🔊 nghe, đọc to ví dụ, che nghĩa để tự kiểm tra.`]);
  }
  STUDY.filter(n=>!DAYS[n].voc && !MOCK.has(n)).forEach(n=>DAYS[n].s.splice(1,0,['voc',10,'<b>Ôn từ vựng</b>: bài test có 8 từ ngẫu nhiên trong các chủ đề đã học.']));
  for (let n=7;n<=84;n+=7) DAYS[n].s.splice(1,0,['voc',10,'<b>Ôn từ vựng</b>: bài test có 10 từ ngẫu nhiên trong các chủ đề đã học.']);
})();
const vocLearned = n => Object.keys(VOCDAY).map(Number).filter(si=>VOCDAY[si]<=n).flatMap(si=>VOCAB[si].w.map((_,wi)=>[si,wi]));
function vocQ([si,wi], fresh){
  const w = VOCAB[si].w[wi];
  const others = pick(VOCAB.flatMap(s=>s.w.map(x=>x.vi)).filter(v=>v!==w.vi), 2);
  const opts = shuffle([w.vi, ...others]);
  return {t:'v', q:w.en, opts, ans:opts.indexOf(w.vi), si, wi, fresh};
}

const PHASES = [
  {id:1, name:'Giai đoạn 1', range:'Tuần 1–4 · Ngày 1–28', goal:'Mỗi ngày: câu Listening mới của cả 4 part + ôn câu cũ · Listening và Reading Part 1–4 trong file của cô · Writing Part 1–3 · học 17 câu Speaking Part 1.'},
  {id:2, name:'Giai đoạn 2', range:'Tuần 5–8 · Ngày 29–56', goal:'Tuần 5–6: học nốt câu Listening mới của cả 4 part · từ tuần 7 chỉ còn ôn · Listening và Reading Part 1–4 mỗi ngày · Writing Part 4 (email) và 16 đề Viết trọng điểm.'},
  {id:3, name:'Giai đoạn 3', range:'Tuần 9–12 · Ngày 57–84', goal:'Ôn Listening Part 1–4 và Reading Part 1–4 mỗi ngày · viết lại 16 đề trọng điểm (lần 2) · 4 buổi thi thử.'}
];
const WEEKS = [...Array(12)].map((_,i)=>{ const w=i+1, ns=[...Array(6)].map((_,j)=>i*7+j+1), l1=ns.flatMap(n=>DAYS[n].l1||[]);
  const parts = {1:'Writing Part 1–2',2:'Writing Part 1–2',3:'Writing Part 3',4:'Writing Part 3',5:'Writing Part 4 (email)',6:'Writing Part 4 (email)',7:'Đề trọng điểm lần 1',8:'Đề trọng điểm lần 1',9:'Đề trọng điểm lần 1–2',10:'Đề trọng điểm lần 2',11:'Đề trọng điểm lần 2 · thi thử',12:'Đề trọng điểm lần 2 · thi thử'}[w];
  return {n:w, ph: w<=4?1:w<=8?2:3, title: parts + (l1.length?` · Listening P1–4 mới (${l1.length} câu P1) + ôn`:' · ôn Listening P1–4'),
    goal: ns.map(n=>DAYS[n].wr.p.title + (DAYS[n].mock?' (thi thử)':'')).join(', ') }; });

/* ---------- bài test ---------- */
function l1Q(i, fresh){ const [q,opts,ans]=LIS1[i]; return {t:'c', q, opts, ans, lis:i, fresh}; }
function l1Pick(pool, k){ const wrong=shuffle(pool.filter(i=>l1w[i])), rest=shuffle(pool.filter(i=>!l1w[i])); return wrong.slice(0,Math.ceil(k/2)).concat(rest).concat(wrong.slice(Math.ceil(k/2))).slice(0,k); }
function wrItems(wr){
  const P = partsOf(wr.p), out = [], ctx = k => P[k] || wr.p.body.slice(0,900);
  const add = (key, k) => { const [min,max,lbl]=WREQ[key]; out.push({t:'w', wp:key, q:`<b>${esc(wr.p.title)} · ${lbl}</b>`, ctx:ctx(k), min, max}); };
  if (wr.part==='12'||wr.part==='full'){ add(1,1); add(2,2); }
  if (wr.part==='3'||wr.part==='full') add(3,3);
  if (wr.part==='4'||wr.part==='full'){ add(41,4); add(42,4); }
  return out;
}
const spQ = k => ({t:'r', part:1, q:SPEAK1[k].q, sec:30, sp:k});
const sp23Q = (part, i, fresh) => { const T = part===2 ? SP2[i] : SP3[i]; return {t:'r', part, tag:`Speaking Part ${part} · ${T.title}${T.key?' ★':''}${fresh?'':' · ôn lại'}`, q:'Nói lần lượt từng câu, mỗi câu 45 giây:', qs:T.qa.map(x=>x.q), img:T.img, sec:45*Math.max(1,T.qa.length)}; };
const sp4Q = (i, fresh) => { const it = SP4ITEMS[i]; const qs = it.kind==='o' ? SP4.odd[it.i].qa.map(x=>x.q) : []; return {t:'r', part:4, prep:60, tag:`Speaking Part 4 · ${it.title}${fresh?'':' · ôn lại'}`, q: it.kind==='o' ? 'Chuẩn bị 1 phút, rồi nói 2 phút cho 3 câu hỏi:' : 'Chuẩn bị 1 phút, rồi nói 2 phút kể chuyện theo bài gộp đề, dùng TEMPLATE B1 trong tab Nói.', qs, sec:120}; };
const l2Learned = n => STUDY.filter(d=>d<=n && DAYS[d].l2!==undefined).map(d=>DAYS[d].l2);
const l2Items = (k, fresh) => LIS2[k].q.map(([s,a])=>({t:'m', q:s, ans:a, l2:k, fresh}));
const l3Learned = n => STUDY.filter(d=>d<=n && DAYS[d].l3!==undefined).map(d=>DAYS[d].l3);
const l3Items = (k, fresh) => LIS3[k].q.map(([s,a])=>({t:'m', q:s, ans:a, l3:k, fresh}));
const l4bLearned = n => Object.keys(L4BDAY).map(Number).filter(k=>L4BDAY[k]<=n);
const l4bItems = (k, fresh) => LIS4B[k][1].map(([q,opts,ans])=>({t:'c4', q, opts, ans, l4b:k, fresh}));
const l4Learned = n => Object.keys(L4DAY).map(Number).filter(k=>L4DAY[k]<=n);
// Topic cũ chỉ có đáp án đúng: 2 phương án sai lấy từ đáp án của các topic khác trong cùng tài liệu.
function l4MC(k, j){ const ans=LIS4[k][1][j]; const others=pick(LIS4.flatMap((t,i)=>i===k?[]:t[1]), 2); const opts=shuffle([ans, ...others]); return {opts, ans:opts.indexOf(ans)}; }
const l4Items = (k, fresh) => LIS4[k][1].map((_,j)=>({t:'c4', q:`Topic “${LIS4[k][0]}”: đáp án câu ${j+1} là gì?`, ...l4MC(k,j), l4:k, fresh}));
function buildQuiz(n){
  const D = DAYS[n], out = [];
  const vocNow = (D.voc||[]).flatMap(si=>VOCAB[si].w.map((_,wi)=>[si,wi])), vocOld = vocLearned(n).filter(([si])=>!(D.voc||[]).includes(si));
  const l2rev = (skip) => { const p=l2Learned(n).filter(x=>x!==skip); if (p.length) l2Items(pick(p,1)[0]).forEach(x=>out.push(x)); };
  const l4brev = (skip) => { const p=l4bLearned(n).filter(x=>x!==skip); if (p.length) l4bItems(pick(p,1)[0]).forEach(x=>out.push(x)); };
  const l4rev = (skip) => { const p=l4Learned(n).filter(x=>x!==skip); if (p.length) l4Items(pick(p,1)[0]).forEach(x=>out.push(x)); };
  const l3rev = (skip) => { const p=l3Learned(n).filter(x=>x!==skip); if (p.length) l3Items(pick(p,1)[0]).forEach(x=>out.push(x)); };
  if (D.review){
    l1Pick(l1Learned(n), 15).forEach(i=>out.push(l1Q(i)));
    l2rev(); l3rev(); l4rev(); l4brev();
    pick(vocLearned(n), 10).forEach(x=>out.push(vocQ(x)));
    pick(spLearned(n), 3).forEach(k=>out.push(spQ(k)));
    { const a=spxLearned(SP2NEW,SP2ORD,n), b=spxLearned(SP3NEW,SP3ORD,n), c=spxLearned(SP4NEW,null,n); if(a.length) out.push(sp23Q(2,pick(a,1)[0])); if(b.length) out.push(sp23Q(3,pick(b,1)[0])); if(c.length) out.push(sp4Q(pick(c,1)[0])); }
    return out;
  }
  // Part 1: câu mới + câu cũ (ưu tiên câu từng sai)
  if (D.mock) l1Pick(l1Learned(n), 13).forEach(i=>out.push(l1Q(i)));
  else if (D.l1){ D.l1.forEach(i=>out.push(l1Q(i,true))); const prev=l1Learned(n).filter(i=>!D.l1.includes(i)); l1Pick(prev, Math.min(6,prev.length)).forEach(i=>out.push(l1Q(i))); }
  else l1Pick(l1Learned(n), 15).forEach(i=>out.push(l1Q(i)));
  // Part 2, 3, 4: chủ đề mới của hôm nay (nếu có) + 1 chủ đề cũ ôn lại
  if (D.l2!==undefined) l2Items(D.l2, true).forEach(x=>out.push(x));
  l2rev(D.l2);
  if (D.l3!==undefined) l3Items(D.l3, true).forEach(x=>out.push(x));
  l3rev(D.l3);
  if (D.l4!==undefined) l4Items(D.l4, true).forEach(x=>out.push(x));
  l4rev(D.l4);
  if (D.l4b!==undefined) l4bItems(D.l4b, true).forEach(x=>out.push(x));
  l4brev(D.l4b);
  if (vocNow.length){ pick(vocNow, 6).forEach(x=>out.push(vocQ(x,true))); pick(vocOld, 4).forEach(x=>out.push(vocQ(x))); }
  else pick(vocOld, 8).forEach(x=>out.push(vocQ(x)));
  wrItems(D.wr).forEach(x=>out.push(x));
  if (D.sp!==undefined) out.push(spQ(D.sp));
  else pick(spLearned(n), D.mock?4:2).forEach(k=>out.push(spQ(k)));
  if (D.sp2.length+D.sp3.length+D.sp4.length){ D.sp2.forEach(i=>out.push(sp23Q(2,i,true))); D.sp3.forEach(i=>out.push(sp23Q(3,i,true))); D.sp4.forEach(i=>out.push(sp4Q(i,true))); }
  else { const a=spxLearned(SP2NEW,SP2ORD,n), b=spxLearned(SP3NEW,SP3ORD,n), c=spxLearned(SP4NEW,null,n); if(a.length) out.push(sp23Q(2,pick(a,1)[0])); if(b.length) out.push(sp23Q(3,pick(b,1)[0])); if(c.length) out.push(sp4Q(pick(c,1)[0])); }
  if (false && D.web){ const P=WEBPART(D.web); out.push({t:'s', q:`Aptis Đề ${D.web} · Listening Part 1 (câu 1–13)`, max:P.p1, key:webKey(D.web,'p1')}); out.push({t:'s', q:`Aptis Đề ${D.web} · Listening Part 4 (câu 16–17)`, max:P.p4, key:webKey(D.web,'p4')}); }

  return out;
}

/* ---------- ngày tháng ---------- */
const startEl = document.getElementById('startDate'), examEl = document.getElementById('examDate');
const iso = d => new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
const today0 = () => { const d=new Date(); d.setHours(0,0,0,0); return d; };
startEl.value = store.get('start', iso(today0()));
examEl.value = store.get('exam', (()=>{const d=new Date(startEl.value+'T00:00'); d.setDate(d.getDate()+84); return iso(d);})());
startEl.onchange = ()=>{ store.set('start', startEl.value); renderAll(); };
examEl.onchange = ()=>{ store.set('exam', examEl.value); renderAll(); };
function todayN(){ if (!startEl.value) return 1; const diff=Math.round((today0()-new Date(startEl.value+'T00:00'))/864e5); return diff<0?0:diff>=84?85:diff+1; }
function dateOfN(n){ const s=new Date(startEl.value+'T00:00'); s.setDate(s.getDate()+n-1); return s; }
const fmt = d => d.toLocaleDateString('vi-VN',{day:'2-digit',month:'2-digit'});
const wd = d => d.toLocaleDateString('vi-VN',{weekday:'short'});
const dayMin = n => DAYS[n].s.reduce((a,x)=>a+x[1],0);
const stepsDone = n => DAYS[n].s.filter((_,i)=>done[sid(n,i)]).length;
function badge(n){ const r=quiz[n]; if(!r) return '<span class="pill">Chưa test</span>'; return `<span class="pill ${r.best>=PASS?'pass':'fail'}">Test ${Math.round(r.best*100)}%</span>`; }

/* ---------- tab lộ trình ---------- */
function renderPlan(keepOpen){
  const box = document.getElementById('planBox'), tn = todayN();
  const open = new Set(keepOpen ? [...box.querySelectorAll('details[open]')].map(x=>x.dataset.w) : [String(Math.min(12,Math.max(1,weekOf(tn))))]);
  box.innerHTML = PHASES.map(p=>`<div class="phase p${p.id}"><h2>${p.name}</h2><div class="muted small" style="font-weight:600">${p.range}</div><p class="muted" style="margin:6px 0 0;max-width:760px">${p.goal}</p>
    <div class="weeks">${WEEKS.filter(w=>w.ph===p.id).map(w=>{
      const ns=[...Array(7)].map((_,i)=>(w.n-1)*7+i+1);
      const tot=ns.reduce((a,n)=>a+DAYS[n].s.length+1,0), c=ns.reduce((a,n)=>a+stepsDone(n)+(quiz[n]?1:0),0), now=weekOf(tn)===w.n;
      return `<details class="week ${now?'now':''}" data-w="${w.n}" ${open.has(String(w.n))?'open':''}>
        <summary><div class="wnum">T${w.n}</div><div><div style="font-weight:700">${w.title}</div><div class="small muted">${fmt(dateOfN(ns[0]))} – ${fmt(dateOfN(ns[6]))}${now?' · <b style="color:var(--accent)">tuần này</b>':''}</div></div><div class="wprog">${Math.round(c/tot*100)}%<div class="bar" style="height:5px;margin-top:4px"><i style="width:${c/tot*100}%"></i></div></div></summary>
        <div class="wbody"><div class="goal"><b>Đề Viết trong tuần:</b> ${w.goal}</div>
        <div class="days">${ns.map(n=>{ const D=DAYS[n]; return `<div class="day ${n===tn?'today':''} ${D.review?'rv':''}"><h4><span>Ngày ${n}${D.review?' · Ôn tập':''}</span><span class="muted">${wd(dateOfN(n))} ${fmt(dateOfN(n))}</span></h4>
          <div class="dtitle">${esc(D.t)}</div>
          <div class="dtags">${D.s.map(x=>`<i class="dot bg-${x[0]}" title="${TAGN[x[0]]}"></i>`).join('')}<span class="small muted">~${dayMin(n)+20} phút · ${stepsDone(n)}/${D.s.length} việc</span></div>
          <div class="row" style="justify-content:space-between;margin-top:8px">${badge(n)}<button class="btn sm" data-open="${n}">Vào học →</button></div></div>`; }).join('')}</div></div>
      </details>`;}).join('')}</div></div>`).join('');
}
document.getElementById('planBox').addEventListener('click', e=>{ const b=e.target.closest('[data-open]'); if(b) openDay(+b.dataset.open); });

/* ---------- tab hôm nay ---------- */
function renderToday(){
  const tn=todayN(), box=document.getElementById('todayBox'), t=document.getElementById('todayTitle'), sub=document.getElementById('todaySub');
  const n = Math.min(84, Math.max(1, tn)), D = DAYS[n];
  if (tn===0){ t.textContent='Sắp bắt đầu'; sub.textContent='Lộ trình chưa tới ngày bắt đầu. Bạn có thể xem trước Ngày 1.'; }
  else if (tn===85){ t.textContent='Bạn đã đi hết 84 ngày'; sub.textContent='Tiếp tục ôn ngân hàng Listening Part 1, Speaking Part 1 và 16 đề Viết trọng điểm tới ngày thi.'; }
  else { t.textContent=`Ngày ${n}/84 ⛵`; sub.textContent=`${D.t}. Tuần ${weekOf(n)} · ${PHASES[WEEKS[weekOf(n)-1].ph-1].name} · khoảng ${dayMin(n)+20} phút gồm cả bài test.`; }
  const late=[]; for (let k=Math.max(1,n-6); k<n; k++){ if (weekOf(k)!==weekOf(n)) continue; if ((DAYS[k].s.length-stepsDone(k))+(quiz[k]?0:1)>0) late.push(k); }
  box.innerHTML = `<div class="grid g2"><div class="card"><h3>Ngày ${n} · ${wd(dateOfN(n))} ${fmt(dateOfN(n))}</h3><div class="small muted" style="margin-bottom:8px">${esc(D.t)}</div>
      ${D.s.map((x,i)=>`<div class="task ${done[sid(n,i)]?'done':''}"><span><em class="tag-${x[0]}">${TAGN[x[0]]} · ${x[1]}'</em>${x[2]}</span></div>`).join('')}
      <div class="task"><span><em class="tag-rev">TEST · 20'</em>Bài kiểm tra cuối ngày ${quiz[n]?'('+Math.round(quiz[n].best*100)+'%)':''}</span></div>
      <button class="btn pri" style="margin-top:10px" data-open="${n}">Vào học ngày ${n} →</button></div>
    <div class="card"><h3>Còn nợ trong tuần</h3>${late.length ? late.map(k=>`<div class="row" style="justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--line)"><span class="small"><b>Ngày ${k}</b> · ${esc(DAYS[k].t)}<br><span class="muted">${stepsDone(k)}/${DAYS[k].s.length} việc · ${quiz[k]?'đã test':'chưa test'}</span></span><button class="btn sm" data-open="${k}">Học bù</button></div>`).join('') : '<p class="muted small">Không có. Bạn đang đúng tiến độ.</p>'}</div></div>`;
}
document.getElementById('todayBox').addEventListener('click', e=>{ const b=e.target.closest('[data-open]'); if(b) openDay(+b.dataset.open); });

function renderStats(){
  let tot=0,c=0; for(let n=1;n<=84;n++){ tot+=DAYS[n].s.length+1; c+=stepsDone(n)+(quiz[n]?1:0); }
  document.getElementById('pctAll').textContent = Math.round(c/tot*100)+'%';
  document.getElementById('cntAll').textContent = `${c}/${tot} việc · đạt ${Object.keys(quiz).filter(k=>quiz[k].best>=PASS).length}/84 bài test`;
  document.getElementById('barAll').style.width = (c/tot*100)+'%';
  const ex = examEl.value ? Math.round((new Date(examEl.value+'T00:00')-today0())/864e5) : null;
  document.getElementById('countdown').textContent = ex==null?'–':ex>0?ex+' ngày':ex===0?'Hôm nay!':'Đã thi';
  const days=new Set([...Object.values(done), ...Object.values(quiz).map(r=>r.date)]); let s=0; const d=today0();
  if (!days.has(iso(d))) d.setDate(d.getDate()-1);
  while (days.has(iso(d))){ s++; d.setDate(d.getDate()-1); }
  document.getElementById('streak').textContent = s+' ngày';
}
function renderAll(keep){ renderPlan(keep); renderToday(); renderStats(); }
document.getElementById('expandAll').onclick=()=>document.querySelectorAll('details.week').forEach(x=>x.open=true);
document.getElementById('collapseAll').onclick=()=>document.querySelectorAll('details.week').forEach(x=>x.open=false);
document.getElementById('resetAll').onclick=()=>{ if(confirm('Xoá toàn bộ dấu tích và điểm bài test?')){ done={}; quiz={}; saveDone(); saveQuiz(); renderAll(); } };

/* ---------- trang bài học theo ngày ---------- */
let CUR = 1, QZ = [];
function openDay(n){ CUR=Math.min(84,Math.max(1,n)); renderDay(); show('day'); }
function l1Card(i){ const [q,opts,ans]=LIS1[i]; return `<div class="l1"><div class="l1q"><span class="pill">${esc(L1LABEL(i))}</span>${esc(q)}</div><div class="l1o">${opts.map((o,k)=>`<span class="${k===ans?'ok':''}">${'ABC'[k]}. ${esc(o)}</span>`).join('')}</div></div>`; }
function l2Card(k){
  const T = LIS2[k];
  return `<div class="small muted" style="margin-bottom:8px">${esc(LIS2_INTRO)}${T.partial?' <b>Ảnh tài liệu bị cắt mất một phần lời thoại của chủ đề này.</b>':''}</div>
  ${['A','B','C','D'].map(s=>`<div class="l2s"><b>${s}:</b> ${T.script[s] ? esc(T.script[s]) : '<span class="muted">(không có trong ảnh tài liệu)</span>'}</div>`).join('')}
  <div class="l2a"><b>Ai là người có quan điểm:</b><ul class="clean">${T.q.map(([s,a])=>`<li>${esc(s)} <b class="ans">${a}</b></li>`).join('')}</ul></div>`;
}
function l4bCard(k){
  const [topic, qs] = LIS4B[k];
  return `<div class="small muted" style="margin-bottom:8px">${esc(LIS4_INTRO)}</div><div class="qq">Topic: ${esc(topic)}</div>${qs.map(([q,opts,ans],j)=>`<div class="l1"><div class="l1q"><span class="qn">${j+1}</span>${esc(q)}</div><div class="l1o" style="flex-direction:column;gap:2px">${opts.map((o,i)=>`<span class="${i===ans?'ok':''}">${'ABC'[i]}. ${esc(o)}</span>`).join('')}</div></div>`).join('')}`;
}
function l4Card(k, withVi){
  const [topic, ans] = LIS4[k];
  return `<div class="small muted" style="margin-bottom:6px">${esc(LIS4_INTRO)}</div><div class="small muted" style="margin-bottom:8px">Đây là 2 đáp án của 2 câu trắc nghiệm trong đề thi với topic tương ứng. Đọc dịch kĩ sang tiếng Việt để ghi nhớ, đi thi khoanh theo như vậy.</div>
  <div class="qq">Topic: ${esc(topic)}</div>
  ${ans.map((a,j)=>`<div class="l2s">- <b class="ans">${esc(a)}</b>${withVi?`<input class="full" data-l4vi="${k}:${j}" placeholder="Dịch sang tiếng Việt (tự lưu)" value="${esc(store.get('l4vi:'+k+':'+j,''))}" style="margin-top:4px;display:block;width:100%">`:''}</div>`).join('')}`;
}
function l3Card(k){
  const T = LIS3[k];
  return `<div class="small muted" style="margin-bottom:8px">${esc(LIS3_INTRO)}</div>
  ${T.d.map(([s,t])=>`<div class="l2s"><b>${s}:</b> ${esc(t)}</div>`).join('')}
  <div class="l2a"><b>Ai là người tương ứng với quan điểm nào? Woman/Man/Both?</b><ul class="clean">${T.q.map(([s,a])=>`<li>${esc(s)}: <b class="ans">${L3NAME[a]}</b></li>`).join('')}</ul></div>`;
}
function renderDay(){
  const n=CUR, D=DAYS[n], w=WEEKS[weekOf(n)-1]; QZ = buildQuiz(n);
  let sec = 1; const H = title => `<h2 class="sec"><span>${sec++}</span>${title}</h2>`;
  document.getElementById('dayBox').innerHTML = `
  <div class="row" style="justify-content:space-between;margin-bottom:10px">
    <button class="btn sm" data-go="${n-1}" ${n<=1?'disabled':''}>← Ngày ${n-1}</button>
    <span class="pill">Tuần ${w.n} · ${PHASES[w.ph-1].name}</span>
    <button class="btn sm" data-go="${n+1}" ${n>=84?'disabled':''}>Ngày ${n+1} →</button></div>
  <h1>Ngày ${n}: ${esc(D.t)}</h1>
  <p class="lead">${wd(dateOfN(n))} ${fmt(dateOfN(n))} · khoảng ${dayMin(n)+20} phút · ${D.s.length} việc + bài test cuối ngày (cần đạt ≥ ${PASS*100}%).</p>
  ${H('Kế hoạch học hôm nay')}
  <div class="card">${D.s.map((x,i)=>{ const id=sid(n,i), on=!!done[id]; return `<label class="task step ${on?'done':''}"><input type="checkbox" data-id="${id}" ${on?'checked':''}><span><em class="tag-${x[0]}">${TAGN[x[0]]} · ${x[1]} phút</em><br>${x[2]}</span></label>`; }).join('')}
    <div class="task step"><span><em class="tag-rev">TEST · 20 phút</em><br>Làm bài kiểm tra ở mục cuối cùng khi đã xong các việc trên.</span></div></div>
  ${D.voc&&D.voc.length ? `${H(`Từ vựng hôm nay · ${D.voc.map(si=>esc(VOCAB[si].name)).join(' · ')}`)}<div class="card"><div class="row" style="justify-content:space-between;margin-bottom:6px"><span class="small muted">Từ vựng do trợ lý soạn theo chủ đề của hôm nay. Bấm 🔊 để nghe phát âm.</span><button class="btn sm" id="hideV">Ẩn/hiện nghĩa</button></div>${D.voc.map(si=>vocTable(si)).join('')}</div>` : ''}
  ${D.l1 ? `${H(`Listening Part 1 hôm nay (${D.l1.length} câu)`)}<div class="card"><div class="row" style="justify-content:space-between;margin-bottom:8px"><span class="small muted">Từ ngân hàng đề Listening Part 1 của bạn. Đáp án đúng theo tài liệu được tô xanh.</span><button class="btn sm" id="hideL">Ẩn/hiện đáp án</button></div>${D.l1.map(l1Card).join('')}</div>` : ''}
  ${D.l4b!==undefined ? `${H(`Listening Part 4 hôm nay (trắc nghiệm) · ${esc(LIS4B[D.l4b][0])}`)}<div class="card">${l4bCard(D.l4b)}</div>` : ''}
  ${D.l4!==undefined ? `${H(`Listening Part 4 hôm nay · topic: ${esc(LIS4[D.l4][0])}`)}<div class="card">${l4Card(D.l4, false)}</div>` : ''}
  ${D.l3!==undefined ? `${H(`Listening Part 3 hôm nay · ${esc(LIS3[D.l3].topic)}`)}<div class="card">${l3Card(D.l3)}</div>` : ''}
  ${D.l2!==undefined ? `${H(`Listening Part 2 hôm nay · ${esc(LIS2[D.l2].topic)}`)}<div class="card">${l2Card(D.l2)}</div>` : ''}
  ${(D.sp2||[]).map(i=>`${H(`Speaking Part 2 hôm nay · ${esc(SP2[i].title)}`)}<div class="card">${spCard(SP2[i])}</div>`).join('')}
  ${(D.sp3||[]).map(i=>`${H(`Speaking Part 3 hôm nay · ${esc(SP3[i].title)}`)}<div class="card">${spCard(SP3[i])}</div>`).join('')}
  ${(D.sp4||[]).map(i=>`${H(`Speaking Part 4 hôm nay · ${esc(SP4ITEMS[i].title)}`)}<div class="card">${sp4Card(i)}</div>`).join('')}
  ${D.sp!==undefined ? `${H(`Speaking Part 1 hôm nay · câu ${D.sp+1}`)}<div class="card"><div class="qq">${esc(SPEAK1[D.sp].q)}</div><div class="small muted" style="margin:6px 0">Bài mẫu trong tài liệu “Speaking Part 1 – Real Tests”:</div><div class="tpl">${SPEAK1[D.sp].a ? esc(SPEAK1[D.sp].a) : "Tài liệu chưa có bài mẫu cho câu này."}</div></div>` : ''}
  ${H('Bài kiểm tra cuối ngày')}
  <p class="muted small" style="margin-top:-6px">${QZ.length} câu, máy chấm toàn bộ: Listening và từ vựng chấm theo đáp án; Writing và Speaking chấm theo tiêu chí Aptis (hoàn thành yêu cầu, ngữ pháp, từ vựng, liên kết, độ trôi chảy) và cho điểm ước lượng theo thang từng part. Speaking cần micro; trên Chrome/Edge máy còn chuyển giọng nói thành chữ để chấm nội dung (âm thanh do dịch vụ nhận dạng giọng nói của trình duyệt xử lý). “Làm lại” sẽ đổi các câu ôn ngẫu nhiên.${quiz[n]?` Điểm cao nhất: <b>${Math.round(quiz[n].best*100)}%</b>.`:''}</p>
  <div id="quizBox">${QZ.map(qHTML).join('')}</div>
  <div class="card result" id="qRes" style="display:none"></div>
  <div class="row" style="margin-top:14px"><button class="btn pri" id="qSubmit">Nộp bài & chấm điểm</button><button class="btn" id="qRetry">Làm lại</button></div>`;
  const box=document.getElementById('dayBox');
  box.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>openDay(+b.dataset.go));
  const hv=document.getElementById('hideV'); if (hv) hv.onclick=()=>hv.closest('.card').classList.toggle('hidevm');
  const hl=document.getElementById('hideL'); if (hl) hl.onclick=()=>hl.closest('.card').classList.toggle('hideans');
  document.getElementById('qSubmit').onclick = grade;
  document.getElementById('qRetry').onclick = ()=>{ renderDay(); document.getElementById('quizBox').scrollIntoView({behavior:'smooth',block:'start'}); };
  box.querySelectorAll('textarea[data-wk]').forEach(ta=>{ ta.value=store.get('w:'+ta.dataset.wk,''); countTA(ta); });
}
function qHTML(q,i){
  if (q.t==='v') return `<div class="q" data-q="${i}"><div class="qh"><span class="qn">${i+1}</span><span class="pill">Từ vựng · ${esc(VOCAB[q.si].name)}${q.fresh?'':' · ôn lại'}</span></div><div class="qq">“${esc(q.q)}” nghĩa là gì? <button class="spk" data-say="${esc(q.q)}" title="Nghe">🔊</button></div><div class="opts">${q.opts.map((o,k)=>`<label class="opt"><input type="radio" name="q${i}" value="${k}"><span>${'ABC'[k]}. ${esc(o)}</span></label>`).join('')}</div><div class="fb" data-fb="${i}"></div></div>`;
  if (q.t==='c4') return `<div class="q" data-q="${i}"><div class="qh"><span class="qn">${i+1}</span><span class="pill">Listening Part 4 · ${esc(q.l4b!=null ? LIS4B[q.l4b][0] : LIS4[q.l4][0])}${q.fresh?'':' · ôn lại'}</span></div><div class="qq">${esc(q.q)}</div><div class="opts">${q.opts.map((o,k)=>`<label class="opt"><input type="radio" name="q${i}" value="${k}"><span>${'ABC'[k]}. ${esc(o)}</span></label>`).join('')}</div><div class="fb" data-fb="${i}"></div></div>`;
  if (q.t==='p4') return `<div class="q" data-q="${i}"><div class="qh"><span class="qn">${i+1}</span><span class="pill">Listening Part 4 · đáp án ${q.j+1}${q.fresh?'':' · ôn lại'}</span></div><div class="qq">Topic: ${esc(q.q)} · gõ lại đáp án thứ ${q.j+1}</div><input class="full" data-p4="${i}" autocomplete="off" spellcheck="false"><div class="fb" data-fb="${i}"></div></div>`;
  if (q.t==='m' && q.l3!=null) return `<div class="q" data-q="${i}"><div class="qh"><span class="qn">${i+1}</span><span class="pill">Listening Part 3 · ${esc(LIS3[q.l3].topic)}${q.fresh?'':' · ôn lại'}</span></div><div class="row" style="justify-content:space-between"><div class="qq">${esc(q.q)}</div><select data-m="${i}" style="width:110px"><option value="">–</option><option value="M">Man</option><option value="W">Woman</option><option value="B">Both</option></select></div><div class="fb" data-fb="${i}"></div></div>`;
  if (q.t==='m') return `<div class="q" data-q="${i}"><div class="qh"><span class="qn">${i+1}</span><span class="pill">Listening Part 2 · ${esc(LIS2[q.l2].topic)}${q.fresh?'':' · ôn lại'}</span></div><div class="row" style="justify-content:space-between"><div class="qq">Ai là người có quan điểm: ${esc(q.q)}</div><select data-m="${i}" style="width:90px"><option value="">–</option><option>A</option><option>B</option><option>C</option><option>D</option></select></div><div class="fb" data-fb="${i}"></div></div>`;
  const tag = q.t==='c' ?`Listening Part 1 · ${esc(L1LABEL(q.lis))}${q.fresh?'':' · ôn lại'}` : q.t==='w' ? 'Writing' : q.t==='r' && q.tag ? esc(q.tag) : q.t==='r' ? `Speaking Part 1 · câu ${q.sp+1}` : '';
  let body='';
  if (q.t==='c') body = `<div class="qq">${esc(q.q)}</div><div class="opts">${q.opts.map((o,k)=>`<label class="opt"><input type="radio" name="q${i}" value="${k}"><span>${'ABC'[k]}. ${esc(o)}</span></label>`).join('')}</div>`;
  if (q.t==='w'){ const wk=`${CUR}:${i}:${q.min}`; body = `<div class="qq">${q.q}</div><div class="tpl ctx">${esc(q.ctx)}</div><textarea data-w="${i}" data-wk="${wk}" data-min="${q.min}" data-max="${q.max}" placeholder="Viết ở đây… (bản nháp tự lưu)"></textarea><div class="small"><b data-wc="${i}">0</b> từ · yêu cầu ${q.min}–${q.max} từ · máy chấm theo tiêu chí Aptis khi nộp bài</div>`; }
  if (q.t==='r') body = `${q.img&&q.img.length?`<div class="spimgs">${q.img.map(s=>`<img src="${s}" alt="Ảnh đề" loading="lazy">`).join('')}</div>`:''}<div class="qq">${esc(q.q)}</div>${q.qs&&q.qs.length?`<ol class="small">${q.qs.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`:''}<div class="spk-box" data-spk="${i}"><button class="btn sm pri" data-spkbtn="${i}">🎙 ${q.prep?'Bắt đầu (1 phút chuẩn bị, rồi nói '+mmss(q.sec)+')':'Bắt đầu nói ('+mmss(q.sec)+')'}</button><div class="spstat small muted" style="margin-top:6px">Bấm nút, nói to vào micro. Hết giờ máy tự dừng và chấm.</div></div>`;
  if (q.t==='s') body = `<div class="qq">Nhập số câu đúng: <b>${esc(q.q)}</b></div><div class="row"><input type="number" class="num" min="0" ${q.max?`max="${q.max}"`:''} data-s="${i}" value="${store.get(q.key||('s:'+CUR+':'+q.q),'')}"> ${q.max?`<span class="muted">/ ${q.max}</span>`:''}</div>`;
  return `<div class="q" data-q="${i}"><div class="qh"><span class="qn">${i+1}</span><span class="pill">${tag}</span></div>${body}<div class="fb" data-fb="${i}"></div></div>`;
}
function countTA(ta){ const n=(ta.value.trim().match(/[\p{L}\p{N}'’-]+/gu)||[]).length; const el=document.querySelector(`[data-wc="${ta.dataset.w}"]`); if(el){ el.textContent=n; el.className = n>=+ta.dataset.min && n<=+ta.dataset.max ? 'ok' : ''; } return n; }
const dayBox = document.getElementById('dayBox');
dayBox.addEventListener('click', e=>{
  const sy=e.target.closest('[data-say]'); if (sy){ e.preventDefault(); say(sy.dataset.say); return; }
  const sb=e.target.closest('[data-spkbtn]'); if (sb){ startSpeak(+sb.dataset.spkbtn); return; }
});
dayBox.addEventListener('input', e=>{ const vi=e.target.dataset && e.target.dataset.l4vi; if (vi!==undefined) store.set('l4vi:'+vi, e.target.value); const ta=e.target.closest('textarea[data-w]'); if(ta){ countTA(ta); store.set('w:'+ta.dataset.wk, ta.value); } });
dayBox.addEventListener('change', e=>{
  const id=e.target.dataset && e.target.dataset.id;
  if (id){ if (e.target.checked) done[id]=iso(new Date()); else delete done[id]; saveDone(); e.target.closest('.task').classList.toggle('done', e.target.checked); renderPlan(true); renderToday(); renderStats(); }
  const si=e.target.dataset && e.target.dataset.s; if (si!==undefined){ const q=QZ[+si]; store.set(q.key||('s:'+CUR+':'+q.q), e.target.value); if (q.key) renderWeb(); }
});
let REC=null;
async function toggleRec(btn){
  const i=btn.dataset.rec, out=dayBox.querySelector(`[data-au="${i}"]`);
  if (REC && REC.state==='recording'){ REC.stop(); return; }
  try{ const stream=await navigator.mediaDevices.getUserMedia({audio:true}); const chunks=[]; REC=new MediaRecorder(stream);
    REC.ondataavailable=ev=>chunks.push(ev.data);
    REC.onstop=()=>{ stream.getTracks().forEach(t=>t.stop()); out.innerHTML=''; const a=document.createElement('audio'); a.controls=true; a.src=URL.createObjectURL(new Blob(chunks,{type:REC.mimeType})); out.appendChild(a); btn.textContent='🎙 Ghi lại'; };
    REC.start(); btn.textContent='⏹ Dừng ghi';
  }catch(err){ out.textContent='Không mở được micro: hãy dùng ứng dụng ghi âm trên điện thoại.'; }
}
function grade(){
  let ok=0, tot=0;
  QZ.forEach((q,i)=>{
    const fb=dayBox.querySelector(`[data-fb="${i}"]`), card=dayBox.querySelector(`[data-q="${i}"]`); let right=false, msg='';
    if (q.t==='c'){ const r=dayBox.querySelector(`input[name="q${i}"]:checked`); right=!!r && +r.value===q.ans; msg = right?'Đúng':`Đáp án theo tài liệu: <b>${esc(q.opts[q.ans])}</b>`;
      if (!right) l1w[q.lis]=(l1w[q.lis]||0)+1; else if (l1w[q.lis] && --l1w[q.lis]<=0) delete l1w[q.lis]; }
    if (q.t==='v'){ const r=dayBox.querySelector(`input[name="q${i}"]:checked`); right=!!r && +r.value===q.ans; msg = right?'Đúng':`Nghĩa: <b>${esc(q.opts[q.ans])}</b> · ${esc(VOCAB[q.si].w[q.wi].ex)}`; }
    if (q.t==='c4'){ const r=dayBox.querySelector(`input[name="q${i}"]:checked`); right=!!r && +r.value===q.ans; msg = right?'Đúng':`Đáp án theo tài liệu: <b>${esc(q.opts[q.ans])}</b>`; }
    if (q.t==='p4'){ const r=l4Sim(dayBox.querySelector(`[data-p4="${i}"]`).value, q.ans); right = r>=0.8; msg = `${Math.round(r*100)}% khớp · Đáp án theo tài liệu: <b>${esc(q.ans)}</b>`; }
    if (q.t==='m'){ right = dayBox.querySelector(`[data-m="${i}"]`).value===q.ans; msg = right?'Đúng':`Đáp án theo tài liệu: <b>${q.l3!=null?L3NAME[q.ans]:q.ans}</b>`; }
    let credit = null;
    if (q.t==='w'){ const ta=dayBox.querySelector(`[data-w="${i}"]`); countTA(ta); const g=gradeWriting(q, ta.value); credit=g.score/g.max; right = credit>=0.6; msg = gradeBox(g,'w'); }
    if (q.t==='r'){ const g=gradeSpeaking(q, SPK[i]); credit=g.score/g.max; right = credit>=0.6; msg = gradeBox(g,'s'); }
    if (q.t==='s'){ const v=dayBox.querySelector(`[data-s="${i}"]`).value; fb.innerHTML = v==='' ? 'Chưa nhập (không tính điểm).' : `Đã ghi: ${v}${q.max?'/'+q.max:''} câu đúng (không tính điểm).`; return; }
    tot++; ok += credit!==null ? credit : (right?1:0); card.className='q '+(right?'good':'bad'); fb.innerHTML=(right?'✓ ':'✗ ')+msg;
  });
  store.set('l1w', l1w);
  const r = tot?ok/tot:0, prev=quiz[CUR];
  quiz[CUR] = {best:Math.max(r, prev?prev.best:0), last:r, total:tot, date:iso(new Date())}; saveQuiz();
  if (r>=PASS && typeof confetti==="function") confetti();
  const res=document.getElementById('qRes'); res.style.display='block'; res.className='card result '+(r>=PASS?'good':'bad');
  res.innerHTML = `<div class="stat">${Math.round(ok*10)/10}/${tot} · ${Math.round(r*100)}%</div><div style="margin-top:6px">${r>=PASS?'🎉 Đạt rồi! Giương buồm sang ngày tiếp theo nào.':`Chưa đạt ${PASS*100}%. Xem lại các câu màu đỏ rồi bấm “Làm lại”.`}</div>${r>=PASS&&CUR<84?`<button class="btn pri" style="margin-top:10px" data-go2="${CUR+1}">Sang ngày ${CUR+1} →</button>`:''}`;
  if (r>=PASS && typeof mascotImg==='function') res.insertAdjacentHTML('afterbegin', `<div style="float:right;margin-left:10px">${mascotImg(['bin','may','song'][CUR%3], 70)}</div>`);
  const g2=res.querySelector('[data-go2]'); if (g2) g2.onclick=()=>openDay(CUR+1);
  res.scrollIntoView({behavior:'smooth',block:'center'});
  renderPlan(true); renderToday(); renderStats(); renderL1();
}

/* ---------- tab Listening Part 1 ---------- */
let L1P = [];
function renderL1(){
  const q=(document.getElementById('l1Search').value||'').trim().toLowerCase(), wrongOnly=document.getElementById('l1Wrong').checked;
  const list=LIS1.map((x,i)=>i).filter(i=>(!wrongOnly||l1w[i]) && (!q || (LIS1[i][0]+' '+LIS1[i][1].join(' ')).toLowerCase().includes(q)));
  document.getElementById('l1Stat').textContent = `${LIS1.length} câu · ${Object.keys(l1w).length} câu đang sai`;
  document.getElementById('l1List').innerHTML = list.map(i=>l1Card(i).replace('<div class="l1q">', `<div class="l1q">${l1w[i]?`<span class="pill fail">sai ${l1w[i]} lần</span>`:''}`)).join('') || '<p class="muted">Không có câu nào.</p>';
}
function startL1(pool){
  L1P = pick(pool.length?pool:L1OK, 13);
  document.getElementById('l1Prac').innerHTML = `<h2>Luyện ${L1P.length} câu</h2>` + L1P.map((i,k)=>`<div class="q" data-lq="${k}"><div class="qh"><span class="qn">${k+1}</span><span class="pill">${esc(L1LABEL(i))}</span></div><div class="qq">${esc(LIS1[i][0])}</div><div class="opts">${LIS1[i][1].map((o,j)=>`<label class="opt"><input type="radio" name="lp${k}" value="${j}"><span>${'ABC'[j]}. ${esc(o)}</span></label>`).join('')}</div><div class="fb" data-lfb="${k}"></div></div>`).join('') + `<div class="card result" id="l1Res" style="display:none"></div><div class="row" style="margin-top:12px"><button class="btn pri" id="l1Grade">Nộp bài</button></div>`;
  document.getElementById('l1Grade').onclick = gradeL1;
  document.getElementById('l1Prac').scrollIntoView({behavior:'smooth'});
}
function gradeL1(){
  let ok=0;
  L1P.forEach((i,k)=>{ const r=document.querySelector(`input[name="lp${k}"]:checked`), right=!!r && +r.value===LIS1[i][2];
    if (right){ ok++; if(l1w[i] && --l1w[i]<=0) delete l1w[i]; } else l1w[i]=(l1w[i]||0)+1;
    document.querySelector(`[data-lq="${k}"]`).className='q '+(right?'good':'bad');
    document.querySelector(`[data-lfb="${k}"]`).innerHTML = right?'✓ Đúng':`✗ Đáp án theo tài liệu: <b>${esc(LIS1[i][1][LIS1[i][2]])}</b>`; });
  store.set('l1w', l1w);
  const res=document.getElementById('l1Res'); res.style.display='block'; res.className='card result '+(ok/L1P.length>=PASS?'good':'bad');
  res.innerHTML=`<div class="stat">${ok}/${L1P.length}</div><div class="small muted">Câu sai được đánh dấu và sẽ xuất hiện nhiều hơn trong bài test hằng ngày.</div>`;
  renderL1();
}
document.getElementById('l1Search').oninput = renderL1;
document.getElementById('l1Wrong').onchange = renderL1;
document.getElementById('l1Hide').onclick = ()=>document.getElementById('l1List').classList.toggle('hideans');
document.getElementById('l1Start').onclick = ()=>startL1(L1OK);
document.getElementById('l1StartW').onclick = ()=>startL1(Object.keys(l1w).map(Number));
renderL1();

/* ---------- tab Listening: Part 2 ---------- */
let L2P = null;
function renderL2(){
  document.getElementById('l2List').innerHTML = LIS2.map((T,k)=>`<details class="pr"><summary><span class="muted">${k+1}.</span> Topic: ${esc(T.topic)}${T.partial?' <span class="pill fail">thiếu một phần lời thoại</span>':''}</summary><div class="prbody" style="white-space:normal">${l2Card(k)}</div></details>`).join('');
}
function startL2(){
  L2P = Math.floor(Math.random()*LIS2.length); const T = LIS2[L2P];
  document.getElementById('l2Prac').innerHTML = `<h2>Topic: ${esc(T.topic)}</h2>` + T.q.map(([s],k)=>`<div class="q" data-l2q="${k}"><div class="row" style="justify-content:space-between"><div class="qq">Ai là người có quan điểm: ${esc(s)}</div><select data-l2s="${k}" style="width:90px"><option value="">–</option><option>A</option><option>B</option><option>C</option><option>D</option></select></div><div class="fb" data-l2f="${k}"></div></div>`).join('') + `<div class="row" style="margin-top:10px"><button class="btn pri" id="l2Grade">Nộp bài</button></div>`;
  document.getElementById('l2Grade').onclick = ()=>{ let ok=0; T.q.forEach(([s,a],k)=>{ const v=document.querySelector(`[data-l2s="${k}"]`).value, r=v===a; if(r) ok++; document.querySelector(`[data-l2q="${k}"]`).className='q '+(r?'good':'bad'); document.querySelector(`[data-l2f="${k}"]`).innerHTML = r?'✓ Đúng':`✗ Đáp án theo tài liệu: <b>${a}</b>`; }); document.getElementById('l2Grade').textContent=`${ok}/4 đúng`; };
}
document.getElementById('l2Start').onclick = startL2;
document.getElementById('l2Hide').onclick = ()=>document.getElementById('l2List').classList.toggle('hideans');
renderL2();

/* ---------- tab Listening: 17 đề online ---------- */
function renderWeb(){
  const box = document.getElementById('webList'); if (!box) return;
  box.innerHTML = `<table><thead><tr><th>Đề</th><th>Số câu</th><th>Ngày trong lộ trình</th></tr></thead><tbody>${WEBSETS.map((m,i)=>`<tr><td><b>Aptis Đề ${i+1}</b></td><td>${m}</td><td>${WEBDAY[i+1]?`<button class="btn sm" data-open="${WEBDAY[i+1]}">Ngày ${WEBDAY[i+1]}</button>`:'—'}</td></tr>`).join('')}</tbody></table>`;
  document.getElementById('webStat').textContent = 'Trang online tự chấm điểm từng đề.';
}
document.getElementById('webList').addEventListener('click', e=>{ const b=e.target.closest('[data-open]'); if(b) openDay(+b.dataset.open); });
renderWeb();

/* ---------- tab Listening: Part 3 ---------- */
function renderL3(){
  document.getElementById('l3List').innerHTML = LIS3.map((T,k)=>`<details class="pr"><summary><span class="muted">${k+1}.</span> Topic: ${esc(T.topic)}</summary><div class="prbody" style="white-space:normal">${l3Card(k)}</div></details>`).join('');
}
function startL3(){
  const k = Math.floor(Math.random()*LIS3.length), T = LIS3[k];
  document.getElementById('l3Prac').innerHTML = `<h2>Topic: ${esc(T.topic)}</h2>` + T.q.map(([s],j)=>`<div class="q" data-l3q="${j}"><div class="row" style="justify-content:space-between"><div class="qq">${esc(s)}</div><select data-l3s="${j}" style="width:110px"><option value="">–</option><option value="M">Man</option><option value="W">Woman</option><option value="B">Both</option></select></div><div class="fb" data-l3f="${j}"></div></div>`).join('') + `<div class="row" style="margin-top:10px"><button class="btn pri" id="l3Grade">Nộp bài</button></div>`;
  document.getElementById('l3Grade').onclick = ()=>{ let ok=0; T.q.forEach(([s,a],j)=>{ const r=document.querySelector(`[data-l3s="${j}"]`).value===a; if(r) ok++; document.querySelector(`[data-l3q="${j}"]`).className='q '+(r?'good':'bad'); document.querySelector(`[data-l3f="${j}"]`).innerHTML = r?'✓ Đúng':`✗ Đáp án theo tài liệu: <b>${L3NAME[a]}</b>`; }); document.getElementById('l3Grade').textContent=`${ok}/4 đúng`; };
}
document.getElementById('l3Start').onclick = startL3;
document.getElementById('l3Hide').onclick = ()=>document.getElementById('l3List').classList.toggle('hideans');
renderL3();

/* ---------- Listening Part 4: so khớp đáp án gõ lại ---------- */
function l4Words(s){ return String(s).toLowerCase().replace(/[’‘`]/g,"'").replace(/[^a-z0-9' ]/g,' ').split(/\s+/).filter(Boolean); }
function l4Sim(a, b){ const x=l4Words(a), y=l4Words(b); if(!x.length) return 0; const dp=Array(y.length+1).fill(0); for(let i=1;i<=x.length;i++){ let prev=0; for(let j=1;j<=y.length;j++){ const t=dp[j]; dp[j]= x[i-1]===y[j-1] ? prev+1 : Math.max(dp[j],dp[j-1]); prev=t; } } return dp[y.length]/Math.max(x.length,y.length); }

/* ---------- tab Listening: Part 4 ---------- */
let L4P = [];
function renderL4(){
  document.getElementById('l4List').innerHTML = LIS4.map(([t,ans],k)=>`<div class="l1"><div class="l1q"><span class="pill">${L4DAY[k]?'Ngày '+L4DAY[k]:'—'}</span>Topic: ${esc(t)}</div><div class="l1o" style="flex-direction:column;gap:2px">${ans.map(a=>`<span class="ok">- ${esc(a)}</span>`).join('')}</div></div>`).join('');
}
function startL4(){
  L4P = pick(LIS4.map((_,k)=>k), 5);
  const items = L4P.flatMap(k=>l4Items(k, true));
  document.getElementById('l4Prac').innerHTML = `<h2>Luyện 5 topic Part 4</h2>` + items.map((x,i)=>`<div class="q" data-l4q="${i}"><div class="qh"><span class="qn">${i+1}</span></div><div class="qq">${esc(x.q)}</div><div class="opts">${x.opts.map((o,m)=>`<label class="opt"><input type="radio" name="l4p${i}" value="${m}"><span>${'ABC'[m]}. ${esc(o)}</span></label>`).join('')}</div><div class="fb" data-l4f="${i}"></div></div>`).join('') + `<div class="row" style="margin-top:10px"><button class="btn pri" id="l4Grade">Nộp bài</button></div>`;
  document.getElementById('l4Grade').onclick = ()=>{ let ok=0; items.forEach((x,i)=>{ const r=document.querySelector(`input[name="l4p${i}"]:checked`), good=!!r && +r.value===x.ans; if(good) ok++; document.querySelector(`[data-l4q="${i}"]`).className='q '+(good?'good':'bad'); document.querySelector(`[data-l4f="${i}"]`).innerHTML = good?'✓ Đúng':`✗ Đáp án theo tài liệu: <b>${esc(x.opts[x.ans])}</b>`; }); document.getElementById('l4Grade').textContent=`${ok}/${items.length} đúng`; };
}
document.getElementById('l4Start').onclick = startL4;
document.getElementById('l4Hide').onclick = ()=>document.getElementById('l4List').classList.toggle('hideans');
renderL4();

/* ---------- tab Listening: Part 4 trắc nghiệm ---------- */
let L4BP = [];
function renderL4B(){
  document.getElementById('l4bList').innerHTML = LIS4B.map((T,k)=>`<details class="pr"><summary><span class="muted">${k+1}.</span> Topic: ${esc(T[0])} ${L4BDAY[k]?`<span class="pill">Ngày ${L4BDAY[k]}</span>`:''}</summary><div class="prbody" style="white-space:normal">${l4bCard(k)}</div></details>`).join('');
}
function startL4B(){
  L4BP = pick(LIS4B.map((_,k)=>k), 5);
  const items = L4BP.flatMap(k=>LIS4B[k][1].map(([q,opts,ans],j)=>({k,j,q,opts,ans})));
  document.getElementById('l4bPrac').innerHTML = `<h2>Luyện 5 topic Part 4</h2>` + items.map((x,i)=>`<div class="q" data-l4bq="${i}"><div class="qh"><span class="qn">${i+1}</span><span class="pill">Topic: ${esc(LIS4B[x.k][0])}</span></div><div class="qq">${esc(x.q)}</div><div class="opts">${x.opts.map((o,m)=>`<label class="opt"><input type="radio" name="l4b${i}" value="${m}"><span>${'ABC'[m]}. ${esc(o)}</span></label>`).join('')}</div><div class="fb" data-l4bf="${i}"></div></div>`).join('') + `<div class="row" style="margin-top:10px"><button class="btn pri" id="l4bGrade">Nộp bài</button></div>`;
  document.getElementById('l4bGrade').onclick = ()=>{ let ok=0; items.forEach((x,i)=>{ const r=document.querySelector(`input[name="l4b${i}"]:checked`), good=!!r && +r.value===x.ans; if(good) ok++; document.querySelector(`[data-l4bq="${i}"]`).className='q '+(good?'good':'bad'); document.querySelector(`[data-l4bf="${i}"]`).innerHTML = good?'✓ Đúng':`✗ Đáp án theo tài liệu: <b>${esc(x.opts[x.ans])}</b>`; }); document.getElementById('l4bGrade').textContent=`${ok}/${items.length} đúng`; };
}
document.getElementById('l4bStart').onclick = startL4B;
document.getElementById('l4bHide').onclick = ()=>document.getElementById('l4bList').classList.toggle('hideans');
renderL4B();

/* ---------- Speaking Part 2–4: thẻ hiển thị + tab Nói ---------- */
function spCard(T){
  return `${T.img.length?`<div class="spimgs">${T.img.map(s=>`<img src="${s}" alt="Ảnh đề" loading="lazy">`).join('')}</div>`:''}${T.note?`<div class="small muted">${esc(T.note)}</div>`:''}
  ${T.qa.length ? T.qa.map(x=>`<div class="spqa"><b>${esc(x.q)}</b><div>${esc(x.a)}</div></div>`).join('') : '<p class="small muted">Tài liệu chưa có câu hỏi và bài mẫu cho đề này.</p>'}`;
}
function sp4Card(i){
  const it = SP4ITEMS[i];
  if (it.kind==='g'){ const g = SP4.groups[it.i]; return `<div class="small muted" style="margin-bottom:6px">Dạng đề kể chuyện (dạng đề hay gặp)</div><div class="spqa"><b>${esc(g.title)}</b><div>${esc(g.text)}</div></div>`; }
  const o = SP4.odd[it.i]; return `<div class="small muted" style="margin-bottom:6px">Dạng đề quan điểm cá nhân (đề dị, hiếm gặp)</div>${o.qa.map(x=>`<div class="spqa"><b>${esc(x.q)}</b><div>${esc(x.a)}</div></div>`).join('')}`;
}
(function speakingTab(){
  const $ = id => document.getElementById(id);
  const forms = k => SPFORM[k].map(f=>`<details class="pr"><summary>📝 ${esc(f.h)}</summary><div class="prbody spform">${esc(f.t)}</div></details>`).join('');
  $('spForm1').innerHTML = forms('p1'); $('spForm2').innerHTML = forms('p2'); $('spForm3').innerHTML = forms('p3');
  $('spForm4').innerHTML = `<div class="grid" style="gap:8px">${forms('p4')}</div>`;
  const list = (arr, el, onlyKey) => { $(el).innerHTML = arr.filter(T=>!onlyKey||T.key).map(T=>`<details class="pr"><summary><span class="muted">${T.no}.</span> ${T.key?'<span class="star">★</span> ':''}${esc(T.title)}</summary><div class="prbody" style="white-space:normal">${spCard(T)}</div></details>`).join(''); };
  list(SP2,'sp2List'); list(SP3,'sp3List');
  document.querySelectorAll('.spKey').forEach(cb=>cb.onchange=()=>list(cb.dataset.for==='2'?SP2:SP3, 'sp'+cb.dataset.for+'List', cb.checked));
  $('sp4Topics').innerHTML = SP4.topics.map(t=>`<li>${esc(t.replace(/^Đề\s*\d+\s*[:.]\s*/,''))}</li>`).join('');
  $('sp4Groups').innerHTML = SP4.groups.map(g=>`<details class="pr"><summary>${esc(g.title)}</summary><div class="prbody">${esc(g.text)}</div></details>`).join('');
  $('sp4Odd').innerHTML = SP4.odd.map(o=>`<details class="pr"><summary>${esc(o.title)}</summary><div class="prbody" style="white-space:normal">${o.qa.map(x=>`<div class="spqa"><b>${esc(x.q)}</b><div>${esc(x.a)}</div></div>`).join('')}</div></details>`).join('');
  $('spTabs').onclick = e => { const b=e.target.closest('.chip'); if(!b) return; document.querySelectorAll('#spTabs .chip').forEach(c=>c.classList.toggle('on',c===b)); document.querySelectorAll('[data-sp]').forEach(d=>d.hidden = d.dataset.sp!==b.dataset.p); };
})();

/* ---------- Từ vựng: phát âm, bảng từ, tab ---------- */
let VOICE = null;
function pickVoice(){ try{ const vs=speechSynthesis.getVoices(); VOICE = vs.find(v=>/en-GB/i.test(v.lang)) || vs.find(v=>/^en/i.test(v.lang)) || null; }catch(e){} }
try{ pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }catch(e){}
function say(text){ try{ speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(text); u.lang='en-GB'; if(VOICE) u.voice=VOICE; u.rate=.85; speechSynthesis.speak(u); }catch(e){ alert('Trình duyệt này không đọc được tiếng Anh. Hãy thử Chrome hoặc Edge.'); } }
function vocTable(si, q){
  const S = VOCAB[si], rows = S.w.filter(w=>!q || (w.en+' '+w.vi+' '+w.ex).toLowerCase().includes(q));
  return `<div class="small" style="font-weight:700;margin-top:6px">${esc(S.name)}${VOCDAY[si]?` <span class="pill">Ngày ${VOCDAY[si]}</span>`:''}</div><table class="vtab">${rows.map(w=>`<tr><td><button class="spk" data-say="${esc(w.en)}" title="Nghe">🔊</button>${esc(w.en)}</td><td><span class="vm">${esc(w.vi)}</span><div class="vx">${esc(w.ex)}</div></td></tr>`).join('')}</table>`;
}
(function vocabTab(){
  const $ = id => document.getElementById(id);
  const draw = () => { const q=($('vSearch').value||'').trim().toLowerCase();
    $('vList').innerHTML = VOCAB.map((S,si)=>{ const t=vocTable(si,q); if (q && !/<tr>/.test(t)) return ''; return `<details class="pr" ${q?'open':''}><summary>${esc(S.name)} <span class="pill">${S.w.length} từ</span>${VOCDAY[si]?` <span class="pill">Ngày ${VOCDAY[si]}</span>`:''}</summary><div class="prbody" style="white-space:normal">${t}</div></details>`; }).join('') || '<p class="muted">Không tìm thấy từ nào.</p>'; };
  $('vSearch').oninput = draw;
  $('vHide').onclick = () => $('vList').classList.toggle('hidevm');
  $('v-vocab').addEventListener('click', e=>{ const s=e.target.closest('[data-say]'); if (s){ e.preventDefault(); say(s.dataset.say); } });
  $('vStart').onclick = () => {
    const items = pick(VOCAB.flatMap((S,si)=>S.w.map((_,wi)=>[si,wi])), 10).map(x=>vocQ(x,true));
    $('vPrac').innerHTML = `<h2>Kiểm tra 10 từ</h2>` + items.map((x,i)=>`<div class="q" data-vq="${i}"><div class="qq">“${esc(x.q)}” nghĩa là gì? <button class="spk" data-say="${esc(x.q)}">🔊</button></div><div class="opts">${x.opts.map((o,k)=>`<label class="opt"><input type="radio" name="vp${i}" value="${k}"><span>${'ABC'[k]}. ${esc(o)}</span></label>`).join('')}</div><div class="fb" data-vf="${i}"></div></div>`).join('') + `<div class="row" style="margin-top:10px"><button class="btn pri" id="vGrade">Nộp bài</button></div>`;
    $('vGrade').onclick = () => { let ok=0; items.forEach((x,i)=>{ const r=document.querySelector(`input[name="vp${i}"]:checked`), good=!!r && +r.value===x.ans; if(good) ok++; document.querySelector(`[data-vq="${i}"]`).className='q '+(good?'good':'bad'); document.querySelector(`[data-vf="${i}"]`).innerHTML = (good?'✓ Đúng · ':'✗ ')+`<b>${esc(x.opts[x.ans])}</b> · ${esc(VOCAB[x.si].w[x.wi].ex)}`; }); $('vGrade').textContent=`${ok}/10 đúng`; if (ok>=8 && typeof confetti==='function') confetti(); };
    $('vPrac').scrollIntoView({behavior:'smooth'});
  };
  draw();
})();

/* ======================= MÁY CHẤM WRITING & SPEAKING =======================
   Mô phỏng tiêu chí chấm Aptis: hoàn thành yêu cầu & bám đề, ngữ pháp/chính tả, độ rộng từ vựng,
   liên kết (từ nối), giọng văn (email), độ trôi chảy (nói). Thang điểm theo part:
   Writing P1 0–3, P2 0–5, P3 0–5, P4 (mỗi email) 0–6 · Speaking P1–P3 0–5, P4 0–6. Đạt câu khi ≥ 60% điểm tối đa.
   Đây là điểm ƯỚC LƯỢNG bằng quy tắc tự động, không thay được giám khảo. */
const G_LINK = ['and','but','because','so','however','although','though','firstly','first of all','secondly','then','finally','besides','moreover','furthermore','in addition','for example','for instance','such as','overall','in conclusion','on the other hand','also','while','whereas','therefore','as a result','in my opinion','i think','i believe','at first','in the end','after that','to be honest','the main reason'];
const G_STOP = new Set('the a an and or but to of in on at for with is are was were be been being it this that these those you your i me my we our they their he she his her them as by from not do does did have has had will would can could should may might there here what when where who why how which about into than then so very just also if all any some more most such only own same other its'.split(' '));
const G_ERR = [
  [/\bi am agree\b/i,'“I am agree” → “I agree”'], [/\bmore (better|worse|easier|bigger|cheaper|faster|happier)\b/i,'“more + so sánh hơn” thừa “more”'],
  [/\b(he|she|it) (go|have|do|like|want|live|work|play|watch|need|think|make|take)\b/i,'động từ ngôi 3 số ít thiếu -s'],
  [/\b(can|must|should|will|could|would) to\b/i,'sau động từ khuyết thiếu không dùng “to”'], [/\bpeoples\b/i,'“peoples” → “people”'],
  [/\bdon't has\b|\bdoesn't has\b|\bdidn't (went|had|saw|did|was)\b/i,'sai trợ động từ'], [/\bvery (like|love|enjoy)\b/i,'“very like” → “really like”'],
  [/\bmany (money|information|advice|homework|furniture)\b/i,'danh từ không đếm được dùng “much”'], [/\ba (apple|hour|idea|interesting|old|important|amazing|english)\b/i,'“a” trước nguyên âm → “an”'],
  [/\b(\w+) \1\b/i,'lặp từ liên tiếp'], [/\bi\b(?![’'])/,'“i” phải viết hoa “I”'], [/\bmyself am\b|\bme and my\b/i,'cách dùng đại từ chưa chuẩn']
];
const G_B1 = new Set(VOCAB.flatMap(s=>s.w.map(x=>x.en.toLowerCase())).filter(w=>!/\s/.test(w)));
const gWords = t => (String(t).toLowerCase().match(/[a-z][a-z'’-]*/g)||[]);
const gSent = t => String(t).split(/(?<=[.!?])\s+|\n+/).map(s=>s.trim()).filter(Boolean);
const clamp01 = x => Math.max(0, Math.min(1, x));
function gRelevance(ans, ctx){
  const key = [...new Set(gWords(ctx).filter(w=>w.length>3 && !G_STOP.has(w)))]; if (!key.length) return 1;
  const a = gWords(ans); let hit = 0; key.forEach(k=>{ if (a.some(x=>x===k || (k.length>5 && x.startsWith(k.slice(0,5))))) hit++; });
  return clamp01(hit / Math.min(key.length, 6));
}
function gLang(text){
  const w = gWords(text), n = w.length || 1, s = gSent(text);
  const caps = s.length ? s.filter(x=>/^[A-Z0-9"“(]/.test(x)).length/s.length : 0;
  const ends = s.length ? s.filter(x=>/[.!?…]["”)]?$/.test(x)).length/s.length : 0;
  const errs = []; G_ERR.forEach(([re,m])=>{ if (re.test(text)) errs.push(m); });
  const accuracy = clamp01(0.45*caps + 0.25*ends + 0.30*(1 - Math.min(1, errs.length*0.25)));
  const uniq = new Set(w.filter(x=>!G_STOP.has(x))).size, content = w.filter(x=>!G_STOP.has(x)).length || 1;
  const ttr = uniq/content, longw = w.filter(x=>x.length>=7).length/n, b1 = w.filter(x=>G_B1.has(x)).length;
  const range = clamp01(0.5*Math.min(1, ttr/0.75) + 0.3*Math.min(1, longw/0.15) + 0.2*Math.min(1, b1/3));
  const links = G_LINK.filter(l=>(' '+String(text).toLowerCase().replace(/[^a-z' ]/g,' ')+' ').includes(' '+l+' '));
  return {accuracy, range, links, errs, wc: w.length};
}
function gWC(n, min, max){ if (!n) return 0; if (n>=min && n<=max) return 1; if (n<min) return clamp01(n/min); return clamp01(1 - (n-max)/max); }
function gradeWriting(q, text){
  const t = String(text||'').trim(), L = gLang(t), wp = q.wp, notes = [];
  if (!t) return {score:0, max:{1:3,2:5,3:5,41:6,42:6}[wp], notes:['Chưa viết bài.']};
  let task, coh = Math.min(1, L.links.length/ (wp===42?4:wp===3?3:2)), reg = 1, max;
  if (wp===1){
    max = 3; const lines = t.split(/\n+/).map(x=>x.trim()).filter(Boolean);
    const okl = lines.slice(0,5).filter(x=>{ const n=gWords(x).length; return n>=1 && n<=5; }).length;
    notes.push(`${lines.length} câu trả lời, ${okl} câu đúng độ dài 1–5 từ.`);
    const score = okl>=5?3: okl>=3?2: okl>=1?1:0; return {score, max, notes, L};
  }
  const rel = gRelevance(t, q.ctx||'');
  if (wp===3){
    const parts = t.split(/\n+/).map(x=>x.trim()).filter(Boolean);
    const each = parts.slice(0,3).map(x=>gWC(gWords(x).length, 30, 40));
    task = clamp01((Math.min(parts.length,3)/3)*0.4 + (each.reduce((a,b)=>a+b,0)/3)*0.3 + rel*0.3);
    notes.push(`${parts.length} câu trả lời (cần 3, mỗi câu 30–40 từ, xuống dòng giữa các câu).`);
  } else task = clamp01(gWC(L.wc, q.min, q.max)*0.6 + rel*0.4);
  if (wp===41 || wp===42){
    const first = t.split(/\n/)[0], last = t.split(/\n/).filter(Boolean).slice(-2).join(' ');
    if (wp===42){
      const g1 = /^\s*dear\s+(sir|madam|manager|mr|mrs|ms|club|members?|the)/i.test(first), g2 = /(yours\s+(faithfully|sincerely)|best\s+regards|kind\s+regards|regards)/i.test(last);
      const contr = (t.match(/\b\w+['’](m|s|re|ve|ll|d|t)\b/gi)||[]).length, paras = t.split(/\n\s*\n|\n/).filter(x=>x.trim()).length;
      reg = clamp01((g1?0.3:0) + (g2?0.3:0) + (contr===0?0.25:0) + (paras>=3?0.15:0));
      if (!g1) notes.push('Thiếu lời chào trang trọng (Dear Sir or Madam / Dear Manager).'); if (!g2) notes.push('Thiếu câu kết trang trọng (Yours faithfully / Best regards).');
      if (contr) notes.push(`Có ${contr} chỗ viết tắt (I'm, don't…) – email trang trọng nên viết đầy đủ.`); if (paras<3) notes.push('Nên chia ít nhất 3 đoạn.');
    } else {
      const g1 = /^\s*(hi|hello|hey|dear)\b/i.test(first), g2 = /(best|love|see you|take care|cheers|bye|talk soon)/i.test(last);
      reg = clamp01((g1?0.5:0) + (g2?0.5:0)); if (!g1) notes.push('Thiếu lời chào thân mật (Hi …,).'); if (!g2) notes.push('Thiếu câu kết thân mật (Best, / See you soon,).');
    }
  }
  max = wp===2||wp===3 ? 5 : 6;
  const w = wp===41||wp===42 ? {task:.35, acc:.25, range:.15, coh:.1, reg:.15} : {task:.4, acc:.3, range:.18, coh:.12, reg:0};
  let total = w.task*task + w.acc*L.accuracy + w.range*L.range + w.coh*coh + w.reg*reg;
  if (L.wc < q.min*0.5) { total = Math.min(total, 1/max); notes.push(`Bài quá ngắn (${L.wc} từ, yêu cầu ${q.min}–${q.max}).`); }
  else if (L.wc < q.min || L.wc > q.max) notes.push(`Số chữ ${L.wc}, yêu cầu ${q.min}–${q.max}.`);
  if (rel < 0.34) notes.push('Bài chưa bám sát đề (ít từ khoá của đề).');
  L.errs.forEach(e=>notes.push('Lỗi: '+e));
  return {score: Math.round(total*max), max, notes, L, parts:{task, acc:L.accuracy, range:L.range, coh, reg}};
}
const S_TPL = ['to be honest','i would like to talk about','at that time','the main reason','at first','during that experience','besides','although','in the end','i felt','overall','i learned'];
function gradeSpeaking(q, rec){
  const max = q.part===4 ? 6 : 5, notes = [];
  if (!rec || !rec.voiced) return {score:0, max, notes:['Chưa ghi âm câu này.']};
  const target = q.sec, flu = clamp01(rec.voiced/(target*0.75)) * (rec.longPause>6 ? 0.8 : 1);
  if (rec.voiced < target*0.5) notes.push(`Thời gian thực sự nói khoảng ${Math.round(rec.voiced)} giây / ${target} giây – cần nói gần đủ thời gian.`);
  if (rec.longPause>6) notes.push(`Có quãng im lặng dài ${Math.round(rec.longPause)} giây.`);
  if (!rec.text){
    notes.push('Trình duyệt không chuyển giọng nói thành chữ được (dùng Chrome hoặc Edge để chấm nội dung), nên chỉ chấm độ trôi chảy, tối đa 60% điểm.');
    return {score: Math.round(flu*0.6*max), max, notes};
  }
  const L = gLang(rec.text), wpm = L.wc/Math.max(1, rec.voiced/60), rel = gRelevance(rec.text, (q.qs||[]).join(' ')+' '+(q.q||''));
  const pace = clamp01(wpm/90), tpl = q.part===4 ? S_TPL.filter(x=>rec.text.toLowerCase().includes(x)).length : 0;
  const task = clamp01(rel*0.6 + Math.min(1, L.wc/(target*1.3))*0.4) * (q.part===4 ? (0.7 + 0.3*Math.min(1, tpl/5)) : 1);
  const lang = clamp01(0.55*L.range + 0.45*(1 - Math.min(1, L.errs.filter(e=>!/viết hoa/.test(e)).length*0.25)));
  const coh = Math.min(1, L.links.length/(q.part===4?4:2));
  const total = 0.3*clamp01(flu*0.7 + pace*0.3) + 0.3*task + 0.25*lang + 0.15*coh;
  notes.push(`Nhận dạng được ${L.wc} từ (~${Math.round(wpm)} từ/phút), ${L.links.length} từ nối.`);
  if (q.part===4) notes.push(`Dùng ${tpl}/${S_TPL.length} cụm của TEMPLATE B1.`);
  if (rel < 0.34) notes.push('Câu trả lời chưa bám sát câu hỏi.');
  L.errs.filter(e=>!/viết hoa/.test(e)).forEach(e=>notes.push('Lỗi: '+e));
  return {score: Math.round(total*max), max, notes, parts:{flu, task, lang, coh}};
}
const pct = x => Math.round(x*100)+'%';
function gradeBox(r, kind){
  const P = r.parts ? Object.entries(kind==='w' ? {'Hoàn thành yêu cầu':r.parts.task, 'Ngữ pháp & chính tả':r.parts.acc, 'Từ vựng':r.parts.range, 'Liên kết':r.parts.coh, ...(r.parts.reg!==1&&r.parts.reg!==undefined?{'Giọng văn email':r.parts.reg}:{})} : {'Trôi chảy':r.parts.flu, 'Bám câu hỏi':r.parts.task, 'Ngôn ngữ':r.parts.lang, 'Liên kết':r.parts.coh}).map(([k,v])=>`<span class="pill">${k} ${pct(v)}</span>`).join(' ') : '';
  return `<b>Điểm ước lượng: ${r.score}/${r.max}</b> ${P}${r.notes.length?`<ul class="small" style="margin:6px 0 0;padding-left:18px">${r.notes.map(n=>`<li>${esc(n)}</li>`).join('')}</ul>`:''}`;
}

/* ---------- ghi âm + đo thời gian nói + nhận dạng giọng nói ---------- */
const SPK = {};   // kết quả ghi âm theo chỉ số câu: {voiced, longPause, text, url}
let SPK_ON = null;
async function startSpeak(i){
  const q = QZ[i], box = dayBox.querySelector(`[data-spk="${i}"]`), stat = box.querySelector('.spstat'), btn = box.querySelector('button');
  if (SPK_ON){ SPK_ON.stop(); return; }
  let stream; try{ stream = await navigator.mediaDevices.getUserMedia({audio:true}); }catch(e){ stat.textContent = 'Không mở được micro. Hãy cho phép trang dùng micro rồi thử lại.'; return; }
  btn.disabled = true;
  for (let p = q.prep||0; p > 0; p--){ stat.textContent = `Chuẩn bị: ${p}s`; await new Promise(r=>setTimeout(r,1000)); }
  btn.disabled = false; btn.textContent = '⏹ Dừng sớm';
  const ctx = new (window.AudioContext||window.webkitAudioContext)(), src = ctx.createMediaStreamSource(stream), an = ctx.createAnalyser(); an.fftSize = 1024; src.connect(an);
  const buf = new Float32Array(an.fftSize); let voiced = 0, silent = 0, longPause = 0, floor = 0.01, n = 0;
  const chunks = []; const rec = new MediaRecorder(stream); rec.ondataavailable = e=>chunks.push(e.data); rec.start();
  let text = ''; const SR = window.SpeechRecognition || window.webkitSpeechRecognition; let sr = null, live = true;
  if (SR){ try{ sr = new SR(); sr.lang = 'en-US'; sr.continuous = true; sr.interimResults = false; sr.onresult = e=>{ for (let k=e.resultIndex;k<e.results.length;k++) if (e.results[k].isFinal) text += ' ' + e.results[k][0].transcript; }; sr.onend = ()=>{ if (live) try{ sr.start(); }catch(e){} }; sr.start(); }catch(e){ sr = null; } }
  let left = q.sec;
  const tick = setInterval(()=>{ an.getFloatTimeDomainData(buf); let s=0; for (const v of buf) s+=v*v; const rms=Math.sqrt(s/buf.length); n++;
    if (n<=5) floor = Math.max(floor, rms*1.8); if (rms > Math.max(0.015, floor)) { voiced += 0.1; silent = 0; } else { silent += 0.1; longPause = Math.max(longPause, silent); } }, 100);
  const clock = setInterval(()=>{ left--; stat.textContent = `Đang nói… còn ${mmss(Math.max(0,left))}`; if (left<=0) stop(); }, 1000);
  function stop(){
    if (!live) return; live = false; clearInterval(tick); clearInterval(clock); SPK_ON = null;
    try{ sr && sr.stop(); }catch(e){} rec.stop(); ctx.close(); beep();
    rec.onstop = ()=>{ stream.getTracks().forEach(t=>t.stop());
      setTimeout(()=>{ SPK[i] = {voiced, longPause, text:text.trim(), url:URL.createObjectURL(new Blob(chunks,{type:rec.mimeType}))};
        const r = gradeSpeaking(q, SPK[i]);
        stat.innerHTML = `<audio controls src="${SPK[i].url}" style="max-width:100%;margin:4px 0"></audio>${SPK[i].text?`<div class="small muted">Máy nghe được: “${esc(SPK[i].text)}”</div>`:''}<div class="small" style="margin-top:4px">${gradeBox(r,'s')}</div>`;
        btn.textContent = '🎙 Nói lại'; }, 600); };
  }
  SPK_ON = {stop};
}
