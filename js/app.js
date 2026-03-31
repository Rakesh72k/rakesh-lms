const HLJS_LIGHT = 'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.7.0/styles/github.min.css';
const HLJS_DARK = 'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.7.0/styles/github-dark.min.css';

// Main Application Logic
class TeachingApp {
  constructor() {
    this.currentSection = 'html';
    this.currentChapterIndex = 0;
    this.chapters = {};
    this.filteredChapters = null;
    this.isDarkMode = localStorage.getItem('theme') === 'dark';
    this.sidebarOpen = false;
    
    this.init();
  }

  async init() {
    this.setupTheme();
    this.setupEventListeners();
    this.loadChaptersStructure();
    await this.loadChapter('html', 0);
    console.log('Teaching app initialized');
  }

  setupTheme() {
    if (this.isDarkMode) {
      document.documentElement.classList.add('dark-mode');
    }
    // Set Highlight.js theme based on current mode
    const hljsLink = document.getElementById('hljs-theme');
    if (hljsLink) hljsLink.href = this.isDarkMode ? HLJS_DARK : HLJS_LIGHT;
  }

  setupEventListeners() {
    // Theme toggle
    const themeToggle = document.getElementById('theme-toggle');
    themeToggle?.addEventListener('click', () => this.toggleTheme());

    // Mobile sidebar toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    mobileToggle?.addEventListener('click', () => this.toggleSidebar());

    // Close sidebar when clicking main content on mobile
    document.querySelector('.main-content')?.addEventListener('click', () => {
      if (window.innerWidth < 768 && this.sidebarOpen) {
        this.toggleSidebar();
      }
    });

    // Search functionality
    const searchBox = document.getElementById('search-box');
    searchBox?.addEventListener('input', (e) => this.filterChapters(e.target.value));

    // Navigation buttons
    document.getElementById('prev-btn')?.addEventListener('click', () => this.previousChapter());
    document.getElementById('next-btn')?.addEventListener('click', () => this.nextChapter());

    // Window resize
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 768 && this.sidebarOpen) {
        this.sidebarOpen = false;
        document.querySelector('.sidebar').classList.remove('open');
      }
    });
  }

  loadChaptersStructure() {
    this.chapters = {
      html: [
        { title: 'Introduction to HTML', id: 'intro' },
        { title: 'Elements and Attributes', id: 'elements' },
        { title: 'Semantic HTML5', id: 'semantic' },
        { title: 'Forms and Input', id: 'forms' },
        { title: 'Images and Media', id: 'media' },
        { title: 'Links and Navigation', id: 'links' },
        { title: 'Tables', id: 'tables' },
        { title: 'Headings and Text', id: 'headings' },
        { title: 'Lists', id: 'lists' },
        { title: 'Divs and Spans', id: 'divs' },
        { title: 'Meta Tags', id: 'meta' },
        { title: 'Document Structure', id: 'structure' },
        { title: 'Accessibility Basics', id: 'accessibility' },
        { title: 'Best Practices', id: 'best-practices' },
        { title: 'HTML Checklists', id: 'checklists' }
      ],
      css: [
        { title: 'Introduction to CSS', id: 'intro' },
        { title: 'Selectors', id: 'selectors' },
        { title: 'Box Model', id: 'box-model' },
        { title: 'Display and Positioning', id: 'display' },
        { title: 'Flexbox', id: 'flexbox' },
        { title: 'CSS Grid', id: 'grid' },
        { title: 'Responsive Design', id: 'responsive' },
        { title: 'Colors and Gradients', id: 'colors' },
        { title: 'Fonts and Typography', id: 'typography' },
        { title: 'Animations and Transitions', id: 'animations' },
        { title: 'Shadows and Effects', id: 'effects' },
        { title: 'Pseudo-classes and Pseudo-elements', id: 'pseudo' },
        { title: 'Media Queries', id: 'media-queries' },
        { title: 'CSS Variables', id: 'variables' },
        { title: 'Best Practices', id: 'best-practices' }
      ],
      javascript: [
        { title: 'Introduction to JavaScript', id: 'intro' },
        { title: 'Variables and Data Types', id: 'variables' },
        { title: 'Operators and Expressions', id: 'operators' },
        { title: 'Control Flow', id: 'control-flow' },
        { title: 'Functions', id: 'functions' },
        { title: 'Objects and Arrays', id: 'objects' },
        { title: 'DOM Manipulation', id: 'dom' },
        { title: 'Events', id: 'events' },
        { title: 'Asynchronous JavaScript', id: 'async' },
        { title: 'Fetch API', id: 'fetch' },
        { title: 'JSON', id: 'json' },
        { title: 'Error Handling', id: 'errors' },
        { title: 'Regular Expressions', id: 'regex' },
        { title: 'Closures and Scope', id: 'scope' },
        { title: 'Best Practices', id: 'best-practices' }
      ],
      sql: [
        { title: 'Introduction to SQL', id: 'intro' },
        { title: 'SQL Basics', id: 'basics' },
        { title: 'INSERT, UPDATE, DELETE', id: 'insert-update-delete' },
        { title: 'Joins', id: 'joins' },
        { title: 'Aggregation and Grouping', id: 'aggregation' },
        { title: 'Subqueries', id: 'subqueries' },
        { title: 'Indexes and Performance', id: 'indexes' },
        { title: 'Transactions and ACID', id: 'transactions' },
        { title: 'Views and Stored Procedures', id: 'views' },
        { title: 'Window Functions', id: 'window-functions' },
        { title: 'Common Table Expressions (CTEs)', id: 'cte' },
        { title: 'Database Design', id: 'design' },
        { title: 'Query Optimization', id: 'optimization' },
        { title: 'SQL Security', id: 'security' },
        { title: 'Advanced SQL Techniques', id: 'advanced' }
      ],
      nodejs: [
        { title: 'Introduction to Node.js', id: 'intro' },
        { title: 'Modules and Exports', id: 'modules' },
        { title: 'Express.js Framework', id: 'express' },
        { title: 'Middleware and Pipeline', id: 'middleware' },
        { title: 'Routing and Controllers', id: 'routing' },
        { title: 'Error Handling', id: 'errors' },
        { title: 'File System Operations', id: 'fs' },
        { title: 'Streams and Buffers', id: 'streams' },
        { title: 'Authentication and JWT', id: 'auth' },
        { title: 'Database Integration', id: 'database' },
        { title: 'Building REST APIs', id: 'rest' },
        { title: 'Testing Node.js Applications', id: 'testing' },
        { title: 'Deployment Strategies', id: 'deployment' },
        { title: 'Performance Optimization', id: 'performance' },
        { title: 'Advanced Node.js Patterns', id: 'advanced' }
      ],
      react: [
        { title: 'Introduction to React', id: 'intro' },
        { title: 'React Components', id: 'components' },
        { title: 'Hooks: useState & useEffect', id: 'hooks' },
        { title: 'Props and Component Communication', id: 'props' },
        { title: 'Conditional Rendering', id: 'conditional' },
        { title: 'Lists and Keys', id: 'lists' },
        { title: 'Forms and Input Handling', id: 'forms' },
        { title: 'useReducer Hook', id: 'reducer' },
        { title: 'Context API', id: 'context' },
        { title: 'Performance Optimization', id: 'performance' },
        { title: 'Error Boundaries', id: 'errors' },
        { title: 'React Router', id: 'router' },
        { title: 'State Management (Redux)', id: 'redux' },
        { title: 'Testing React Components', id: 'testing' },
        { title: 'Advanced React Patterns', id: 'advanced' }
      ],
      git: [
        { title: 'Introduction to Git & GitHub', id: 'intro' },
        { title: 'Branching and Workflows', id: 'branching' },
        { title: 'Collaboration & Pull Requests', id: 'collaboration' },
        { title: 'Merge Conflicts', id: 'conflicts' },
        { title: 'Rebasing and Cherry-picking', id: 'rebase' },
        { title: 'Tagging and Releases', id: 'tagging' },
        { title: 'GitHub Actions', id: 'actions' },
        { title: 'Git Hooks', id: 'hooks' },
        { title: 'Advanced Git Commands', id: 'advanced' },
        { title: 'Code Review Best Practices', id: 'review' },
        { title: 'Commit Messages and History', id: 'commits' },
        { title: 'Stashing and Cleaning', id: 'stash' },
        { title: 'Submodules and Subtrees', id: 'submodules' },
        { title: 'Git Security', id: 'security' },
        { title: 'Git Workflows (GitFlow, Trunk-based)', id: 'workflows' }
      ],
      typescript: [
        { title: 'Introduction to TypeScript', id: 'intro' },
        { title: 'Types and Type Annotations', id: 'types' },
        { title: 'Advanced Types', id: 'advanced-types' },
        { title: 'Interfaces', id: 'interfaces' },
        { title: 'Classes and OOP', id: 'classes' },
        { title: 'Generics', id: 'generics' },
        { title: 'Enums', id: 'enums' },
        { title: 'Type Guards and Narrowing', id: 'type-guards' },
        { title: 'Modules and Namespaces', id: 'modules' },
        { title: 'Decorators Basics', id: 'decorators' },
        { title: 'Advanced Decorators', id: 'advanced-decorators' },
        { title: 'Utility Types', id: 'utility-types' },
        { title: 'Conditional Types', id: 'conditional' },
        { title: 'Best Practices', id: 'best-practices' },
        { title: 'Real-World TypeScript Projects', id: 'projects' }
      ],
      backend: [
        { title: 'Introduction to Backend Architecture', id: 'intro' },
        { title: 'Data Structures: Linear Collections', id: 'linear' },
        { title: 'Data Structures: Trees and Graphs', id: 'trees' },
        { title: 'Hash Tables and Maps', id: 'hash' },
        { title: 'Algorithm Basics and Analysis', id: 'algorithms' },
        { title: 'Sorting Algorithms', id: 'sorting' },
        { title: 'Searching and String Algorithms', id: 'searching' },
        { title: 'Graph Algorithms', id: 'graph-algorithms' },
        { title: 'Dynamic Programming', id: 'dp' },
        { title: 'Microservices Architecture', id: 'microservices' },
        { title: 'API Design Patterns', id: 'api-design' },
        { title: 'Database Design and Normalization', id: 'db-design' },
        { title: 'Cloud Computing Fundamentals', id: 'cloud' },
        { title: 'AWS and Cloud Deployment', id: 'aws' },
        { title: 'Docker, Kubernetes & Orchestration', id: 'kubernetes' }
      ]
    };
    
    this.renderTOC();
    console.log('%c⚡ oppty techhub - Comprehensive Web Development & Backend Learning Platform', 'color: #0066cc; font-size: 16px; font-weight: bold;');
    console.log('%c📚 9 Courses | 105+ Chapters | Complete Deep Learning Platform', 'color: #ff6b35; font-size: 12px; font-weight: bold;');
    console.log('%cby rakesh k', 'color: #ff6b35; font-size: 12px;');
  }

  renderTOC() {
    const toc = document.getElementById('toc');
    toc.innerHTML = '';

    for (const [section, chapters] of Object.entries(this.chapters)) {
      const sectionEl = document.createElement('div');
      sectionEl.className = 'toc-section';

      const titleBtn = document.createElement('button');
      titleBtn.className = `toc-section-title ${section === this.currentSection ? 'active' : 'collapsed'}`;
      titleBtn.innerHTML = `<span class="expand-icon">▸</span> ${section.toUpperCase()}`;
      
      const isOpen = section === this.currentSection;
      titleBtn.classList.toggle('collapsed', !isOpen);

      titleBtn.addEventListener('click', () => {
        const chaptersDiv = sectionEl.querySelector('.toc-chapters');
        titleBtn.classList.toggle('collapsed');
        chaptersDiv.classList.toggle('hidden');
      });

      const chaptersDiv = document.createElement('div');
      chaptersDiv.className = `toc-chapters ${!isOpen ? 'hidden' : ''}`;

      const filteredChaps = this.filteredChapters 
        ? chapters.filter(ch => ch.title.toLowerCase().includes(this.filteredChapters.toLowerCase()))
        : chapters;

      filteredChaps.forEach((chapter, index) => {
        const chapterEl = document.createElement('div');
        chapterEl.className = 'toc-chapter';
        if (section === this.currentSection && index === this.currentChapterIndex) {
          chapterEl.classList.add('active');
        }
        chapterEl.textContent = chapter.title;
        chapterEl.addEventListener('click', () => this.loadChapter(section, index));
        chaptersDiv.appendChild(chapterEl);
      });

      sectionEl.appendChild(titleBtn);
      sectionEl.appendChild(chaptersDiv);
      toc.appendChild(sectionEl);
    }
  }

  async loadChapter(section, index) {
    const chapters = this.chapters[section];
    if (!chapters || !chapters[index]) {
      console.error(`Chapter not found: ${section}/${index}`);
      return;
    }

    this.currentSection = section;
    this.currentChapterIndex = index;
    const chapter = chapters[index];
    const filePath = `./chapters/${section}/${chapter.id}.html`;

    // Show loading state
    const contentArea = document.getElementById('chapter-content');
    contentArea.innerHTML = '<div class="loading"><div class="spinner"></div><span>Loading chapter...</span></div>';

    try {
      const response = await fetch(filePath);
      if (!response.ok) {
        console.warn(`Chapter file not found: ${filePath}`);
        contentArea.innerHTML = `<div class="loading"><span>Chapter content not yet available</span></div>`;
        return;
      }

      const html = await response.text();
      contentArea.innerHTML = html;

      // Syntax highlight any code blocks inside the loaded chapter
      if (window.hljs && typeof hljs.highlightAll === 'function') {
        try { hljs.highlightAll(); } catch (e) { /* highlight failure should not break app */ }
      }

    } catch (error) {
      console.error(`Error loading chapter: ${error}`);
      contentArea.innerHTML = `<div class="loading"><span>Error loading chapter</span></div>`;
    }

    // Update header
    document.querySelector('.content-header h2').textContent = chapter.title;

    // Update navigation buttons
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === chapters.length - 1;

    // Update TOC
    this.renderTOC();

    // Scroll to top
    document.querySelector('.content-scroll').scrollTop = 0;
  }

  previousChapter() {
    if (this.currentChapterIndex > 0) {
      this.loadChapter(this.currentSection, this.currentChapterIndex - 1);
    }
  }

  nextChapter() {
    const chapters = this.chapters[this.currentSection];
    if (this.currentChapterIndex < chapters.length - 1) {
      this.loadChapter(this.currentSection, this.currentChapterIndex + 1);
    }
  }

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    if (this.isDarkMode) {
      document.documentElement.classList.add('dark-mode');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark-mode');
      localStorage.setItem('theme', 'light');
    }
    // Swap highlight.js theme when toggling
    const hljsLink = document.getElementById('hljs-theme');
    if (hljsLink) hljsLink.href = this.isDarkMode ? HLJS_DARK : HLJS_LIGHT;
  }

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('open');
  }

  filterChapters(query) {
    this.filteredChapters = query.trim() === '' ? null : query;
    this.renderTOC();
  }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.app = new TeachingApp();
});
