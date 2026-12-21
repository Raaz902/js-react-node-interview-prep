// Insert a question into ASKED-IN-INTERVIEWS.md at a given position,
// renumber everything after it, and rebuild the Contents.
//
// Usage:
//   node tools/insert-question.js <new-question.md> <position> "<Topic>" "<Builds on>"
//   node tools/insert-question.js --rebuild     (only regenerate Contents and sections)
//
// Questions are grouped into one collapsible section per topic. A topic's
// questions must be next to each other in reading order.
//
// The new file holds one question in the usual format, with any number in
// its heading ("## Q0. Title"). "Builds on" uses the FINAL numbering.

const fs = require('fs');
const path = require('path');

const DOC = path.join(__dirname, '..', 'ASKED-IN-INTERVIEWS.md');
const [newFile, posArg, topic, builds] = process.argv.slice(2);
const rebuild = newFile === '--rebuild';
const pos = rebuild ? Infinity : Number(posArg);
if (!rebuild && (!newFile || !pos || !topic || !builds)) {
  console.error('Usage: node tools/insert-question.js <file.md> <position> "<Topic>" "<Builds on>"');
  process.exit(1);
}

const doc = fs.readFileSync(DOC, 'utf8');
const firstQ = doc.indexOf('\n## Q1.');  // (section header above it is regenerated)
const tplAt = doc.indexOf('<!--\nTEMPLATE');
const header = doc.slice(0, doc.indexOf('## Contents'));
const template = doc.slice(tplAt);

// Existing questions, in order
const SECTION_OPEN = /^(?:# .+|<a id=".*"><\/a>)\n\n<details(?: open)? class="section">\n<summary>.*<\/summary>\n\n/gm;
const SECTION_CLOSE = /^<\/details><!-- \/section -->\n\n?/gm;
const sections = doc.slice(firstQ + 1, tplAt).replace(SECTION_OPEN, '').replace(SECTION_CLOSE, '').split(/(?=^## Q\d+\. )/m).filter((s) => /^## Q\d+\. /.test(s));

// Existing topic + builds-on, read from the reading-order table
const meta = {};
for (const m of doc.matchAll(/^\| Q(\d+) \| \[.*?\]\(#.*?\) \| (.+?) \| (.+?) \|$/gm)) {
  meta[m[1]] = { topic: m[2].replace(/<[^>]+>/g, ''), builds: m[3] };
}

// old number → new number
const remap = (n) => (n >= pos ? n + 1 : n);
const remapRefs = (text) => text.replace(/\bQ(\d+)\b/g, (_, n) => 'Q' + remap(Number(n)));

const items = sections.map((sec, i) => {
  const old = i + 1;
  return { sec: remapRefs(sec), topic: meta[old].topic, builds: remapRefs(meta[old].builds) };
});
if (!rebuild) items.splice(pos - 1, 0, { sec: fs.readFileSync(newFile, 'utf8'), topic, builds });

const slug = (h) => '#' + h.toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, '').replace(/ /g, '-');

const texts = [];
const rows = items.map((it, i) => {
  const n = i + 1;
  let sec = it.sec.replace(/^## Q\d+\. /, `## Q${n}. `);
  sec = sec.replace(/\s*$/, '\n\n');  // exactly one blank line after each question
  texts.push(sec);
  const heading = sec.match(/^## (.+)$/m)[1];
  return { n, title: heading.replace(/^Q\d+\. /, ''), topic: it.topic, builds: it.builds, anchor: slug(heading) };
});

const topics = [...new Set(rows.map((r) => r.topic))];

// Body: one collapsible section per topic
let body = '';
for (const t of topics) {
  const idx = rows.map((r, i) => (r.topic === t ? i : -1)).filter((i) => i >= 0);
  if (idx[idx.length - 1] - idx[0] + 1 !== idx.length) {
    console.error(`Topic "${t}" is split up in reading order (${idx.map((i) => 'Q' + (i + 1)).join(', ')}). Move its questions together.`);
    process.exit(1);
  }
  const first = idx[0] + 1, last = idx[idx.length - 1] + 1;
  const range = first === last ? `Q${first}` : `Q${first}–Q${last}`;
  body += `<a id="${slug(t).slice(1)}"></a>\n\n<details class="section">\n<summary><h1>${t} <sub>(${range})</sub></h1></summary>\n\n`;
  body += idx.map((i) => texts[i]).join('');
  body += '</details><!-- /section -->\n\n';
}
// Contents: topic cards (toc-topics), then the reading-order table (toc-all).
// The classes only add styling; GitHub shows plain dropdowns and a table.
let contents = '## Contents\n\n**Filter by topic:** click a topic to see only its questions.\n\n<div class="toc-topics">\n\n';
for (const t of topics) {
  const rs = rows.filter((r) => r.topic === t);
  contents += `<details class="toc-topic">\n<summary><b>${t}</b> <span class="count">${rs.length}</span></summary>\n\n[Go to the ${t} section](${slug(t)})\n\n`;
  contents += rs.map((r) => `- <span class="qn">Q${r.n}</span> [${r.title}](${r.anchor})`).join('\n') + '\n\n</details>\n\n';
}
contents += '</div>\n\n';
contents += `<details open class="toc-all">\n<summary><b>All questions, in reading order</b> <span class="count">${rows.length}</span></summary>\n\n`;
contents += '| # | Question | Topic | Builds on |\n|---|---|---|---|\n';
contents += rows.map((r) => `| Q${r.n} | [${r.title}](${r.anchor}) | <span class="tag">${r.topic}</span> | ${r.builds} |`).join('\n');
contents += '\n\n</details>\n\n---\n\n';

fs.writeFileSync(DOC, header + contents + body + template);
console.log(rebuild ? `Rebuilt. Total questions: ${rows.length}, sections: ${topics.length}` : `Inserted as Q${pos}. Total questions: ${rows.length}`);
