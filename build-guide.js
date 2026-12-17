// Builds JS-Interview-Guide.md from the learn.md files, in learning order.
// Run again after editing any learn.md:  node build-guide.js
const fs = require('node:fs');
const path = require('node:path');

const ROOT = __dirname;

// ---------- read a learn.md into { oneLiner, sections[] } ----------
function load(folder) {
  const text = fs.readFileSync(path.join(ROOT, folder, 'learn.md'), 'utf8').replace(/\r\n/g, '\n');
  const lines = text.split('\n');
  const sections = [];
  let current = null;
  let oneLiner = '';
  let inCode = false;

  for (const line of lines) {
    if (line.startsWith('```')) inCode = !inCode;
    if (!inCode && line.startsWith('## ')) {
      current = { heading: line.slice(3).trim(), body: [] };
      sections.push(current);
      continue;
    }
    if (!current) {
      if (line.startsWith('> **In one line:**')) oneLiner = line;
      continue;
    }
    current.body.push(line);
  }

  for (const s of sections) {
    // drop "Next:" pointers and trailing separators / blank lines
    s.body = s.body.filter((l) => !l.startsWith('➡️'));
    while (s.body.length && /^(---|\s*)$/.test(s.body.at(-1))) s.body.pop();
  }
  return { oneLiner, sections };
}

// "2. `var` vs `let`" -> "`var` vs `let`",  "Part 3: Promises" -> "Promises"
const cleanHeading = (h) => h.replace(/^Part \d+:\s*/, '').replace(/^\d+\.\s*/, '');

// Push headings down one level (## -> ###, ### -> ####), outside code blocks only
function demote(lines) {
  let inCode = false;
  return lines.map((l) => {
    if (l.startsWith('```')) inCode = !inCode;
    return !inCode && /^#{2,5} /.test(l) ? '#' + l : l;
  });
}

// Anchor ids like VS Code / GitHub produce
const slug = (s) =>
  s.toLowerCase().trim().replace(/[^\p{L}\p{N}\s-]/gu, '').replace(/\s/g, '-');

// ---------- the learning order ----------
const L = Object.fromEntries(
  [
    '01-closures-scope',
    '02-this-call-apply-bind',
    '03-prototypes',
    '04-array-methods',
    '05-functional',
    '06-promises-event-loop',
    '07-objects',
    '08-patterns',
    '09-tricky-output',
    '10-execution-context',
    '11-modern-js',
    '12-browser',
    '13-react',
    '14-node-express',
    '15-coding-challenges',
    '16-react-advanced',
    '17-node-advanced',
    '18-express-api',
    '19-auth-security',
    '20-typescript',
    '21-mongodb',
    '22-sql',
    '23-system-design',
    '24-html-css',
    '25-testing-quality',
    '26-devops-aws',
    '27-dsa-coding',
    '28-projects-behavioral',
  ].map((f) => [f, load(f)]),
);

const byHeading = (folder, test) => L[folder].sections.filter((s) => test(s.heading));
const all = (folder) => L[folder].sections;

const ARROW_NOTE = {
  heading: 'Arrow functions (quick primer)',
  body: [
    '',
    'You\'ll see arrows everywhere in this guide. Three ways to write a function:',
    '',
    '```js',
    'function add(a, b) { return a + b; }      // declaration',
    'const add = function (a, b) { return a + b; }; // expression',
    'const add = (a, b) => a + b;               // arrow',
    '```',
    '',
    'Arrow shortcuts:',
    '',
    '```js',
    'const double = x => x * 2;          // one param: () optional',
    'const sum = (a, b) => a + b;        // one expression: auto-return',
    'const make = () => ({ id: 1 });     // returning an object: wrap in ( )',
    'const log = (msg) => {              // { } body: needs an explicit return',
    '  console.log(msg);',
    '};',
    '```',
    '',
    '| | Regular function | Arrow function |',
    '|---|---|---|',
    '| Own `this` | ✅ yes (depends on the call) | ❌ borrows it from outside |',
    '| `arguments` object | ✅ | ❌ (use `...args`) |',
    '| Can be used with `new` | ✅ | ❌ |',
    '',
    '> 💡 That `this` difference is a big deal: Chapter 6 explains it.',
  ],
};

const chapters = [
  {
    part: 'Part 1: Foundations',
    title: 'Types, Coercion & Equality',
    folder: '09-tricky-output',
    why: 'Needs nothing. Every later chapter assumes you know how values behave.',
    oneLiner: L['09-tricky-output'].oneLiner,
    sections: all('09-tricky-output'),
  },
  {
    title: 'Objects & References',
    folder: '07-objects',
    why: 'Spread/rest `...`, destructuring and "objects are shared by reference" are used in every chapter after this.',
    oneLiner: L['07-objects'].oneLiner,
    sections: all('07-objects'),
  },
  {
    title: 'Functions as Values',
    folder: '05-functional',
    why: 'Callbacks, arrow functions and higher-order functions show up in `this`, closures, arrays and promises.',
    oneLiner: L['05-functional'].oneLiner,
    sections: [ARROW_NOTE, ...byHeading('05-functional', (h) => /^[123]\./.test(h))],
  },
  {
    part: 'Part 2: How JavaScript Runs Your Code',
    title: 'Execution Context, Call Stack & Memory',
    folder: '10-execution-context',
    why: 'Explains *why* hoisting and scope behave the way they do. Read it before Scope & Hoisting.',
    oneLiner: L['10-execution-context'].oneLiner,
    sections: all('10-execution-context'),
  },
  {
    title: 'Scope & Hoisting',
    folder: '01-closures-scope',
    why: 'Builds on execution context (Chapter 4). Needed before `this` and closures.',
    oneLiner: '> **In one line:** scope decides **where** a variable can be seen; hoisting decides **when** it can be used.',
    sections: byHeading('01-closures-scope', (h) => /^[123]\./.test(h)),
  },
  {
    title: 'this, call, apply & bind',
    folder: '02-this-call-apply-bind',
    why: 'Closure helpers like `once` and `memoize` use `fn.apply(this, args)`, so learn this before closures.',
    oneLiner: L['02-this-call-apply-bind'].oneLiner,
    sections: all('02-this-call-apply-bind'),
  },
  {
    title: 'Closures',
    folder: '01-closures-scope',
    why: 'Builds on scope (Chapter 5) and uses `apply` (Chapter 6).',
    oneLiner: L['01-closures-scope'].oneLiner,
    sections: byHeading('01-closures-scope', (h) => !/^[123]\./.test(h)),
  },
  {
    title: 'Prototypes & Classes',
    folder: '03-prototypes',
    why: '`new` is built using `Constructor.call(obj, ...)` from Chapter 6.',
    oneLiner: L['03-prototypes'].oneLiner,
    sections: all('03-prototypes'),
  },
  {
    part: 'Part 3: Working with Data',
    title: 'Array Methods',
    folder: '04-array-methods',
    why: 'Uses callbacks (Chapter 3). The polyfills live on `Array.prototype` (Chapter 8) and use `this` (Chapter 6).',
    oneLiner: L['04-array-methods'].oneLiner,
    sections: all('04-array-methods'),
  },
  {
    part: 'Part 4: Async & Modern JavaScript',
    title: 'Promises, async/await & the Event Loop',
    folder: '06-promises-event-loop',
    why: 'Uses callbacks and closures. Needed for fetch, timers, React effects and Node.',
    oneLiner: L['06-promises-event-loop'].oneLiner,
    sections: all('06-promises-event-loop'),
  },
  {
    title: 'Modern JS: Classes, Errors, Generators & Modules',
    folder: '11-modern-js',
    why: 'Async error handling needs promises (Chapter 10). Modules are needed for React and Node.',
    oneLiner: L['11-modern-js'].oneLiner,
    sections: all('11-modern-js'),
  },
  {
    part: 'Part 5: The Browser',
    title: 'DOM, Rendering, Storage, Network & Security',
    folder: '12-browser',
    why: '`fetch` uses promises (Chapter 10). The DOM basics are needed before DOM events (Chapter 15).',
    oneLiner: L['12-browser'].oneLiner,
    sections: all('12-browser'),
  },
  {
    title: 'HTML, CSS, Caching & Web Vitals',
    folder: '24-html-css',
    why: 'Completes the browser picture from the previous chapter. Needs no JS beyond the basics.',
    oneLiner: L['24-html-css'].oneLiner,
    sections: all('24-html-css'),
  },
  {
    part: 'Part 6: Patterns Interviewers Love',
    title: 'Currying, Compose, Debounce & Throttle',
    folder: '05-functional',
    why: 'Combines closures (Chapter 7), `apply` (Chapter 6) and timers (Chapter 10).',
    oneLiner: '> **In one line:** build smarter functions out of existing ones: pre-fill their arguments, chain them, or control how often they run.',
    sections: byHeading('05-functional', (h) => !/^[123]\./.test(h)),
  },
  {
    title: 'Events, EventEmitter & LRU Cache',
    folder: '08-patterns',
    why: 'Uses the DOM (Chapter 12) plus callbacks, closures, classes and `Map`.',
    oneLiner: L['08-patterns'].oneLiner,
    sections: all('08-patterns'),
  },
  {
    part: 'Part 7: React',
    title: 'React',
    folder: '13-react',
    why: 'Uses almost everything: closures (stale state), references (immutability), events, promises and modules.',
    oneLiner: L['13-react'].oneLiner,
    sections: all('13-react'),
  },
  {
    title: 'React: Advanced & Performance',
    folder: '16-react-advanced',
    why: 'Builds directly on the React chapter: rendering internals, performance, auth, Redux Toolkit.',
    oneLiner: L['16-react-advanced'].oneLiner,
    sections: all('16-react-advanced'),
  },
  {
    part: 'Part 8: Node.js & APIs',
    title: 'Node.js & Express',
    folder: '14-node-express',
    why: 'Builds on the event loop, modules and EventEmitter from earlier chapters.',
    oneLiner: L['14-node-express'].oneLiner,
    sections: all('14-node-express'),
  },
  {
    title: 'Express & REST API Design',
    folder: '18-express-api',
    why: 'Deepens the Express basics: middleware order, error handling, REST, pagination, idempotency, webhooks.',
    oneLiner: L['18-express-api'].oneLiner,
    sections: all('18-express-api'),
  },
  {
    title: 'Authentication & Security',
    folder: '19-auth-security',
    why: 'Uses middleware and cookies from the API chapter, plus XSS/CSRF from the browser chapter.',
    oneLiner: L['19-auth-security'].oneLiner,
    sections: all('19-auth-security'),
  },
  {
    title: 'TypeScript',
    folder: '20-typescript',
    why: 'Typing React components and Express requests needs both of those chapters first.',
    oneLiner: L['20-typescript'].oneLiner,
    sections: all('20-typescript'),
  },
  {
    part: 'Part 9: Databases',
    title: 'MongoDB & Mongoose',
    folder: '21-mongodb',
    why: 'APIs need a database. Race conditions and duplicates connect back to idempotency.',
    oneLiner: L['21-mongodb'].oneLiner,
    sections: all('21-mongodb'),
  },
  {
    title: 'SQL & Database Concepts',
    folder: '22-sql',
    why: 'Compare with MongoDB: joins, ACID, isolation and indexes (SQL Server syntax).',
    oneLiner: L['22-sql'].oneLiner,
    sections: all('22-sql'),
  },
  {
    part: 'Part 10: Production & Scale',
    title: 'Node.js: Advanced & Production',
    folder: '17-node-advanced',
    why: 'Scaling, caching, queues and slow-API fixes need Node, APIs and databases first.',
    oneLiner: L['17-node-advanced'].oneLiner,
    sections: all('17-node-advanced'),
  },
  {
    title: 'System Design & Architecture',
    folder: '23-system-design',
    why: 'Combines everything: APIs, auth, databases, caching, queues and scaling.',
    oneLiner: L['23-system-design'].oneLiner,
    sections: all('23-system-design'),
  },
  {
    title: 'Testing & Code Quality',
    folder: '25-testing-quality',
    why: 'Testing React, Express and services assumes you know all three.',
    oneLiner: L['25-testing-quality'].oneLiner,
    sections: all('25-testing-quality'),
  },
  {
    title: 'AWS, Docker & Deployment',
    folder: '26-devops-aws',
    why: 'How the whole system gets built, shipped and monitored.',
    oneLiner: L['26-devops-aws'].oneLiner,
    sections: all('26-devops-aws'),
  },
  {
    part: 'Part 11: Interview Day',
    title: 'Coding Challenges',
    folder: '15-coding-challenges',
    why: 'Mixes every JS concept, so practise it near the end.',
    oneLiner: L['15-coding-challenges'].oneLiner,
    sections: all('15-coding-challenges'),
  },
  {
    title: 'DSA Coding in JavaScript',
    folder: '27-dsa-coding',
    why: 'Classic algorithm warm-ups: patterns, Big-O, and how to talk while coding.',
    oneLiner: L['27-dsa-coding'].oneLiner,
    sections: all('27-dsa-coding'),
  },
  {
    title: 'Your Projects & Behavioural Questions',
    folder: '28-projects-behavioral',
    why: 'Last, because your project answers draw on every chapter above.',
    oneLiner: L['28-projects-behavioral'].oneLiner,
    sections: all('28-projects-behavioral'),
  },
];

// ---------- write the guide ----------
const out = [];
const chapterHeading = (c, i) => `${i + 1}. ${c.title}`;

out.push('# Full-Stack (JS · React · Node · DB) Interview Guide: Everything in One Place');
out.push('');
out.push('> ⏰ **Interview soon?** Start with [INTERVIEW-TOMORROW.md](INTERVIEW-TOMORROW.md): a revision plan and ready-to-speak answers.');
out.push('');
out.push('> Generated from the `learn.md` files by `node build-guide.js`. Edit those files, not this one.');
out.push('');
out.push('Chapters are ordered so that **each one only uses ideas from earlier chapters**. Read top to bottom.');
out.push('');
out.push('After each chapter, practise in its folder: `questions.md` → `exercise.js` → `npm test -- <number>` → `solution.js`.');
out.push('');
out.push('## 📚 Contents');
out.push('');
out.push('| # | Chapter | Why it comes here | Practice folder |');
out.push('|---|---|---|---|');
chapters.forEach((c, i) => {
  out.push(`| ${i + 1} | [${c.title}](#${slug(chapterHeading(c, i))}) | ${c.why} | \`${c.folder}\` |`);
});
out.push('');

chapters.forEach((c, i) => {
  if (c.part) {
    out.push('---', '', `# ${c.part}`, '');
  } else {
    out.push('---', '');
  }
  out.push(`## ${chapterHeading(c, i)}`, '');
  out.push(c.oneLiner, '');
  out.push(`🧪 **Practice:** \`${c.folder}/\`  ·  📌 **Why here:** ${c.why}`, '');
  for (const s of c.sections) {
    out.push(`### ${cleanHeading(s.heading)}`);
    out.push(...demote(s.body).map((l) => l.replace(/\]\(\.\.\//g, '](')), '');
  }
  out.push('[⬆ Back to contents](#-contents)', '');
});

out.push('---', '', '# 🎯 Tricky Question Banks', '');
out.push('Each chapter has a \`questions.md\` with "what does this print?" puzzles and interview questions. Predict first, then open the answer.', '');
out.push('| Topic | Questions |', '|---|---|');
for (const f of fs.readdirSync(ROOT).filter((d) => /^\d\d-/.test(d)).sort()) {
  if (fs.existsSync(path.join(ROOT, f, 'questions.md'))) {
    out.push(`| ${f.slice(3).replace(/-/g, ' ')} | [${f}/questions.md](${f}/questions.md) |`);
  }
}
out.push('', '---', '', '🎉 **Done!** Now go back and work through the exercises folder by folder.', '');

fs.writeFileSync(path.join(ROOT, 'JS-Interview-Guide.md'), out.join('\n').replace(/\n{3,}/g, '\n\n'));
console.log(`Wrote JS-Interview-Guide.md: ${chapters.length} chapters`);
