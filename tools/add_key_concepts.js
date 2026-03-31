const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CHAPTERS_DIR = path.join(ROOT, 'chapters');
const SENTINEL = '<!-- key-concepts-by-copilot -->';

const mapping = {
  css: [
    'Selectors and combinators',
    'Box model (content, padding, border, margin)',
    'Specificity and the cascade',
    'Layout systems: Flexbox and Grid',
    'Responsive design and media queries',
    'Typography, colors, and design tokens',
    'Custom properties (CSS variables)',
    'Transitions, animations and performance',
    'Accessibility and contrast',
    'Best practices and architecture'
  ],
  html: [
    'Document structure and semantics',
    'Head, meta tags, and SEO basics',
    'Forms and input elements',
    'Media: images, audio, video, and formats',
    'Links, anchors, and navigation',
    'Accessibility (ARIA, landmarks, semantic tags)',
    'Tables and lists (when to use)',
    'Document flow: block vs inline',
    'Validation and DOCTYPE',
    'Progressive enhancement principles'
  ],
  javascript: [
    'Variables, types and basic operators',
    'Control flow: conditionals and loops',
    'Functions and scope',
    'Objects and arrays',
    'DOM manipulation and events',
    'Asynchronous JS: callbacks, promises, async/await',
    'Fetch/API calls and JSON',
    'Error handling and debugging',
    'Modules and bundling basics',
    'Performance and memory considerations'
  ],
  backend: [
    'API design and REST principles',
    'Data modeling and database design',
    'Authentication and authorization',
    'Security best practices (input validation, sanitization)',
    'Caching and performance optimization',
    'Scaling strategies and microservices',
    'Error handling and observability (logs, metrics)',
    'Deployment and containers (Docker/Kubernetes)',
    'Testing and CI/CD',
    'Backup and recovery strategies'
  ],
  nodejs: [
    'Event loop and asynchronous patterns',
    'Modules (CommonJS/ESM) and package management',
    'Streams and buffers',
    'File system and process APIs',
    'Express and HTTP servers',
    'Middleware and routing',
    'Error handling and logging',
    'Testing and debugging',
    'Performance and clustering',
    'Deployment and environment management'
  ],
  git: [
    'Repository basics and commits',
    'Branching strategies',
    'Merging vs rebasing',
    'Resolving conflicts',
    'Pull requests and code review',
    'Hooks and automation',
    'Stash and temporary changes',
    'Submodules and subtrees',
    'Tags and releases',
    'Workflows and CI integration'
  ],
  react: [
    'Components and props',
    'State management and hooks',
    'Lifecycle and effects (useEffect)',
    'Context and providers',
    'Performance: memoization and code-splitting',
    'Routing and navigation',
    'Forms and controlled components',
    'Testing React components',
    'State management patterns (Redux, Zustand)',
    'Accessibility in React'
  ],
  sql: [
    'Normalization and schema design',
    'Joins and relational queries',
    'Indexes and performance',
    'Transactions and isolation levels',
    'Aggregation and GROUP BY',
    'CTEs and subqueries',
    'Query optimization and EXPLAIN',
    'Constraints and data integrity',
    'Views and materialized views',
    'Window functions and analytics'
  ],
  typescript: [
    'Basic types and annotations',
    'Interfaces and type aliases',
    'Generics and reusable types',
    'Union, intersection, and mapped types',
    'Type guards and narrowing',
    'Utility types and mapped helpers',
    'Configuration (tsconfig) and compiler options',
    'Integrating with JS projects',
    'Advanced patterns and decorators',
    'Tooling and editor integration'
  ],
  default: [
    'Core idea and purpose',
    'When to use it in real projects',
    'Common pitfalls and edge cases',
    'Small exercises to practice',
    'Resources for deeper learning'
  ]
};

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

function keyConceptsHtml(title, concepts) {
  const items = concepts.map(c => `    <li>${c}</li>`).join('\n');
  return `\n<section class="key-concepts">\n  <h4>Key concepts — ${title}</h4>\n  <ul>\n${items}\n  </ul>\n  ${SENTINEL}\n</section>\n`;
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
    if (content.includes(SENTINEL)) continue; // already has key concepts

    const rel = path.relative(CHAPTERS_DIR, file);
    const parts = rel.split(path.sep);
    const category = parts[0] ? parts[0].toLowerCase() : 'default';
    const concepts = mapping[category] || mapping['default'];

    const title = category.charAt(0).toUpperCase() + category.slice(1);
    const block = keyConceptsHtml(title, concepts);

    // Find insertion point: before QA sentinel if present, else before expanded sentinel, else append
    const qaIndex = content.indexOf('<!-- qa-expanded-by-copilot -->');
    const expIndex = content.indexOf('<!-- expanded-by-copilot -->');
    const insertIndex = qaIndex !== -1 ? qaIndex : (expIndex !== -1 ? expIndex : -1);

    if (insertIndex !== -1) {
      // insert before sentinel's line
      const before = content.slice(0, insertIndex);
      const after = content.slice(insertIndex);
      content = before + block + after;
    } else {
      content = content + '\n' + block;
    }

    fs.writeFileSync(file, content, 'utf8');
    updated++;
    console.log('Inserted key concepts into:', rel);
  }

  console.log(`Done. Updated ${updated} files.`);
}

run();
