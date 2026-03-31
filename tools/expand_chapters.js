const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CHAPTERS_DIR = path.join(ROOT, 'chapters');
const SENTINEL = '<!-- expanded-by-copilot -->';

function titleFromFilename(filename) {
  const name = path.basename(filename, '.html');
  return name
    .replace(/[-_]/g, ' ')
    .split(' ')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) files.push(...walk(full));
    else if (e.isFile() && full.endsWith('.html')) files.push(full);
  }
  return files;
}

function generateBlock(title) {
  return `\n<hr>\n<section class="expanded-explanation">\n  <h4>Further explanation — ${title}</h4>\n  <p>This section expands on the key ideas introduced above and provides concise, practical context so you can apply the concepts more effectively. Focus on the core problem solved by this topic, common pitfalls, and simple strategies to get unstuck quickly.</p>\n  <p>Practical tips:</p>\n  <ul>\n    <li>Start small: try one concrete example in the browser or a REPL to see behavior.</li>\n    <li>Relate the concept to real problems: think about why it matters in an application.</li>\n    <li>Watch for edge cases: consider empty inputs, very large inputs, and invalid data.</li>\n  </ul>\n  <p>Next steps: review the examples above, run them in your console, and modify inputs until you understand how each part responds. When comfortable, try combining two related lessons to build a small feature.</p>\n  ${SENTINEL}\n</section>\n`;
}

function run() {
  if (!fs.existsSync(CHAPTERS_DIR)) {
    console.error('Chapters directory not found:', CHAPTERS_DIR);
    process.exit(1);
  }

  const files = walk(CHAPTERS_DIR);
  console.log('Found', files.length, 'chapter files.');

  let updated = 0;
  for (const file of files) {
    let content = fs.readFileSync(file, 'utf8');
    if (content.includes(SENTINEL)) continue; // already appended

    const title = titleFromFilename(file);
    const block = generateBlock(title);
    content = content + block;
    fs.writeFileSync(file, content, 'utf8');
    updated++;
    console.log('Appended to', path.relative(ROOT, file));
  }

  console.log(`Done. Updated ${updated} files.`);
}

run();
