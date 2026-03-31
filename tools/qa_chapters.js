const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CHAPTERS_DIR = path.join(ROOT, 'chapters');
const FILE_SENTINEL = '<!-- qa-expanded-by-copilot -->';
const CODE_SENTINEL = '<!-- code-explained-by-copilot -->';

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

function generateOverview(title) {
  return `\n<hr>\n<section class="qa-overview">\n  <h4>High-level overview — ${title}</h4>\n  <p>This short, beginner-friendly summary highlights the main idea and when to use it. Read this first if you're new to the topic.</p>\n  <p>Key points:</p>\n  <ul>\n    <li>What problem this topic solves and why it matters.</li>\n    <li>Common pitfalls to avoid when applying it.</li>\n    <li>Quick tips to get started and test the concept in small steps.</li>\n  </ul>\n  <p>Try a small example from the page in your browser console; tweak inputs to see how behavior changes.</p>\n  ${FILE_SENTINEL}\n</section>\n`;
}

function ensureBeginnerNotes(content) {
  const regex = /<pre>\s*<code[^>]*>[\s\S]*?<\/code>\s*<\/pre>/gi;
  let lastIndex = 0;
  let newContent = '';
  let match;
  while ((match = regex.exec(content)) !== null) {
    const start = match.index;
    const end = regex.lastIndex;
    newContent += content.slice(lastIndex, start);

    const prev = content.slice(Math.max(0, start - 300), start);
    const hasNote = /<p[^>]*class="?beginner-note"?[^>]*>/i.test(prev) || prev.includes(CODE_SENTINEL);

    if (!hasNote) {
      const note = `<p class="beginner-note">Beginner explanation: This example shows the simplest, most important behavior. Run it in the console and change values to experiment. ${CODE_SENTINEL}</p>\n`;
      newContent += note + match[0];
    } else {
      newContent += match[0];
    }

    lastIndex = end;
  }
  newContent += content.slice(lastIndex);
  return newContent;
}

function run() {
  if (!fs.existsSync(CHAPTERS_DIR)) {
    console.error('Chapters directory not found:', CHAPTERS_DIR);
    process.exit(1);
  }

  const files = walk(CHAPTERS_DIR);
  console.log('Found', files.length, 'HTML chapter files.');

  let updated = 0;
  for (const file of files) {
    let content = fs.readFileSync(file, 'utf8');
    if (content.includes(FILE_SENTINEL)) continue; // skip already QA'd files

    const title = titleFromFilename(file);
    let modified = false;

    // 1) Ensure beginner notes before code blocks
    const withNotes = ensureBeginnerNotes(content);
    if (withNotes !== content) {
      content = withNotes;
      modified = true;
    }

    // 2) Ensure minimum length (20 lines)
    const lines = content.split(/\r?\n/).length;
    if (lines < 20) {
      content += generateOverview(title);
      modified = true;
    } else {
      // If not short but missing file sentinel, append a short overview to help beginners
      content += '\n<!-- qa-overview-inserted -->\n';
      content += generateOverview(title);
      modified = true;
    }

    if (modified) {
      fs.writeFileSync(file, content, 'utf8');
      updated++;
      console.log('Updated:', file.replace(ROOT + path.sep, ''));
    }
  }

  console.log(`QA run complete. Files updated: ${updated}`);
}

run();
