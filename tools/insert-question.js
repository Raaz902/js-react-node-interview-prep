// Insert a question into ASKED-IN-INTERVIEWS.md at a given position,
// renumber everything after it, and rebuild the Contents.
//
// Usage:
//   node tools/insert-question.js <new-question.md> <position> "<Topic>" "<Builds on>"
//
// The new file holds one question in the usual format, with any number in
// its heading ("## Q0. Title"). "Builds on" uses the FINAL numbering.

const fs = require('fs');
const path = require('path');

const DOC = path.join(__dirname, '..', 'ASKED-IN-INTERVIEWS.md');
const [newFile, posArg, topic, builds] = process.argv.slice(2);
const pos = Number(posArg);
if (!newFile || !pos || !topic || !builds) {
  console.error('Usage: node tools/insert-question.js <file.md> <position> "<Topic>" "<Builds on>"');
  process.exit(1);
}

const doc = fs.readFileSync(DOC, 'utf8');
const firstQ = doc.indexOf('\n## Q1.');
const tplAt = doc.indexOf('<!--\nTEMPLATE');
const header = doc.slice(0, doc.indexOf('## Contents'));
const template = doc.slice(tplAt);

// Existing questions, in order
const sections = doc.slice(firstQ + 1, tplAt).split(/(?=^## Q\d+\. )/m).filter((s) => /^## Q\d+\. /.test(s));

// Existing topic + builds-on, read from the reading-order table
const meta = {};
for (const m of doc.matchAll(/^\| Q(\d+) \| \[.*?\]\(#.*?\) \| (.+?) \| (.+?) \|$/gm)) {
  meta[m[1]] = { topic: m[2], builds: m[3] };
}

// old number → new number
const remap = (n) => (n >= pos ? n + 1 : n);
const remapRefs = (text) => text.replace(/\bQ(\d+)\b/g, (_, n) => 'Q' + remap(Number(n)));

const items = sections.map((sec, i) => {
  const old = i + 1;
  return { sec: remapRefs(sec), topic: meta[old].topic, builds: remapRefs(meta[old].builds) };
});
items.splice(pos - 1, 0, { sec: fs.readFileSync(newFile, 'utf8'), topic, builds });

const slug = (h) => '#' + h.toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, '').replace(/ /g, '-');

let body = '';
const rows = items.map((it, i) => {
  const n = i + 1;
  let sec = it.sec.replace(/^## Q\d+\. /, `## Q${n}. `);
  if (!sec.endsWith('\n')) sec += '\n';
  body += sec;
  const heading = sec.match(/^## (.+)$/m)[1];
  return { n, title: heading.replace(/^Q\d+\. /, ''), topic: it.topic, builds: it.builds, anchor: slug(heading) };
});

const topics = [...new Set(rows.map((r) => r.topic))];
let contents = '## Contents\n\n**Filter by topic:** click a topic to see only its questions.\n\n';
for (const t of topics) {
  const rs = rows.filter((r) => r.topic === t);
  contents += `<details>\n<summary><b>${t}</b> (${rs.length})</summary>\n\n`;
  contents += rs.map((r) => `- Q${r.n}. [${r.title}](${r.anchor})`).join('\n') + '\n\n</details>\n\n';
}
contents += `<details open>\n<summary><b>All questions, in reading order</b> (${rows.length})</summary>\n\n`;
contents += '| # | Question | Topic | Builds on |\n|---|---|---|---|\n';
contents += rows.map((r) => `| Q${r.n} | [${r.title}](${r.anchor}) | ${r.topic} | ${r.builds} |`).join('\n');
contents += '\n\n</details>\n\n---\n\n';

fs.writeFileSync(DOC, header + contents + body + template);
console.log(`Inserted as Q${pos}. Total questions: ${rows.length}`);
