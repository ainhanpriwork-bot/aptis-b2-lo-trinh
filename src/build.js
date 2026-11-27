// Build: inject writing prompts + speaking part 1 bank into app.html -> index.html
const fs = require('fs'), path = require('path');
const [, , txtDir, tplPath, outPath] = process.argv;
const read = f => fs.readFileSync(path.join(txtDir, f), 'utf8').replace(/^﻿/, '').replace(/﻿/g, '');

// Priority list from "KHOANH VÙNG TRỌNG ĐIỂM VIẾT"
const khoanh = read('khoanh.txt').split(/\r?\n/);
const start = khoanh.findIndex(l => l.trim() === 'WRITING');
const priority = khoanh.slice(start + 1).map(s => s.trim()).filter(Boolean);
const key = s => s.toUpperCase().replace(/\(.*?\)/g, '').replace(/[^A-Z ]/g, ' ').replace(/\bCLUB\b/g, '').replace(/\s+/g, ' ').trim().replace(/^WRITING (?=\S)/, '');
const prioKeys = priority.map(key);

const skip = new Set(['khoanh.txt', 'tl.txt', 'speak.txt']);
const prompts = fs.readdirSync(txtDir).filter(f => f.endsWith('.txt') && !skip.has(f)).map(f => {
  let t = read(f).replace(/\r/g, '');
  // restore line breaks lost in merged paragraphs
  t = t.replace(/([^\n])(PART\s*\d|Part\s*\d|Đề\s*\d|PHIÊN BẢN\s*\d|Dear\s)/g, '$1\n$2')
       .replace(/\n{3,}/g, '\n\n').trim();
  const lines = t.split('\n');
  const title = lines[0].trim();
  const body = lines.slice(1).join('\n').trim();
  const k = key(title);
  let rank = prioKeys.findIndex(p => p === k || k.startsWith(p) || p.startsWith(k));
  if (k === 'COLLEGE') rank = -1;
  return { title, body, rank, versions: (body.match(/PHIÊN BẢN|Đề\s*\d/g) || []).length || 1 };
}).sort((a, b) => (a.rank < 0) - (b.rank < 0) || a.rank - b.rank || a.title.localeCompare(b.title));

// Speaking Part 1 bank
const sp = read('speak.txt').replace(/\r/g, '').split('\n').map(s => s.trim()).filter(Boolean);
const qa = []; let cur = null;
for (const l of sp.slice(1)) {
  const m = l.match(/^(\d{1,2})\.?\s+(.*)$/);
  if (m && +m[1] === qa.length + 1) { cur = { q: m[2].trim(), a: [] }; qa.push(cur); }
  else if (cur) cur.a.push(l);
}
for (const x of qa) x.a = x.a.join('\n')
  .replace(/Bộ câu hỏi về/g, 'Nhóm câu hỏi');

const dir = path.dirname(tplPath);
const tpl = fs.readFileSync(tplPath, 'utf8').replace('/*__PLANJS__*/', ()=>fs.readFileSync(path.join(dir,'plan.js'),'utf8').replace('/*__DAYS__*/', ()=>'').replace('/*__LIS1__*/', ()=>fs.readFileSync(path.join(dir,'lis1.js'),'utf8')+fs.readFileSync(path.join(dir,'lis1b.js'),'utf8')+fs.readFileSync(path.join(dir,'lis2.js'),'utf8')+fs.readFileSync(path.join(dir,'lis3.js'),'utf8')+fs.readFileSync(path.join(dir,'lis4.js'),'utf8')+fs.readFileSync(path.join(dir,'lis4b.js'),'utf8')+fs.readFileSync(path.join(dir,'sp.js'),'utf8')+fs.readFileSync(path.join(dir,'spforms.js'),'utf8')+fs.readFileSync(path.join(dir,'vocab.js'),'utf8')));
const html = tpl
  .replace('/*__PROMPTS__*/[]', ()=>JSON.stringify(prompts))
  .replace('/*__SPEAK1__*/[]', ()=>JSON.stringify(qa))
  .replace('/*__PRIORITY__*/[]', ()=>JSON.stringify(priority));
fs.writeFileSync(outPath, html, 'utf8');
console.log('prompts', prompts.length, 'priority', priority.length, 'matched', prompts.filter(p => p.rank >= 0).length, 'speak', qa.length);
console.log(prompts.map(p => p.rank + ':' + p.title).join(' | '));
