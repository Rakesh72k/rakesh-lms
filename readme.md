# Web Development Learning Platform

A comprehensive, static, client-side web application for teaching HTML, CSS, and JavaScript with practical examples and hands-on coding exercises.

## Features

✨ **Core Features:**
- 📚 **Complete Curriculum**: 15 chapters each for HTML, CSS, and JavaScript (45 total)
- 🎨 **Beautiful Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- 🌙 **Light/Dark Theme**: Toggle between light and dark modes (persists via localStorage)
- 🔍 **Search & Filter**: Quickly find chapters by keyword
- ⌨️ **Try It Editor**: Interactive HTML/CSS/JavaScript editor with live preview
- ▶️ **Run & Copy Controls**: Every code example has Run and Copy buttons
- 📱 **Mobile Optimized**: Sidebar overlays on small screens, responsive layout
- ✅ **Important Points Box**: Draggable glass-style containers for key concepts
- ◀️▶️ **Navigation**: Previous/Next chapter buttons
- 📖 **Expandable TOC**: Collapse/expand sections to keep interface clean

## Project Structure

```
break system/
├── index.html              # Main application entry point
├── css/
│   └── styles.css          # Complete stylesheet with theming and responsive design
├── js/
│   ├── app.js              # Main application logic (routing, chapter loading, UI)
│   └── editor.js           # Try It editor controls and preview functionality
└── chapters/
    ├── html/               # 15 HTML chapters
    │   ├── intro.html
    │   ├── elements.html
    │   ├── semantic.html
    │   ├── forms.html
    │   ├── media.html
    │   ├── links.html
    │   ├── tables.html
    │   ├── headings.html
    │   ├── lists.html
    │   ├── divs.html
    │   ├── meta.html
    │   ├── structure.html
    │   ├── accessibility.html
    │   ├── best-practices.html
    │   └── checklists.html
    ├── css/                # 15 CSS chapters
    │   ├── intro.html
    │   ├── selectors.html
    │   ├── box-model.html
    │   ├── display.html
    │   ├── flexbox.html
    │   ├── grid.html
    │   ├── responsive.html
    │   ├── colors.html
    │   ├── typography.html
    │   ├── animations.html
    │   ├── effects.html
    │   ├── pseudo.html
    │   ├── media-queries.html
    │   ├── variables.html
    │   └── best-practices.html
    └── javascript/         # 15 JavaScript chapters
        ├── intro.html
        ├── variables.html
        ├── operators.html
        ├── control-flow.html
        ├── functions.html
        ├── objects.html
        ├── dom.html
        ├── events.html
        ├── async.html
        ├── fetch.html
        ├── json.html
        ├── errors.html
        ├── regex.html
        ├── scope.html
        └── best-practices.html
```

## Installation

### Option 1: Using Python (Recommended)
```bash
cd "break system"
python -m http.server 8000
# Visit http://localhost:8000 in your browser
```

### Option 2: Using Node.js
```bash
cd "break system"
npx http-server
# Visit http://localhost:8080 in your browser
```

### Option 3: Live Server (VS Code)
1. Install the "Live Server" extension in VS Code
2. Right-click `index.html` → "Open with Live Server"

### Option 4: Direct File Access
Simply open `index.html` directly in your browser (some features may be limited due to CORS).

## How to Use

1. **Select a Topic**: Click on HTML, CSS, or JavaScript in the sidebar to expand the section
2. **Choose a Chapter**: Click any chapter title to load its content
3. **Read Content**: The main area displays the chapter with explanations and code examples
4. **Navigate**: Use "Previous" and "Next" buttons or click chapters in the sidebar
5. **Search**: Use the search box to filter chapters
6. **Toggle Theme**: Click the moon icon to switch between light and dark mode

## Customization & Extension

### Adding New Chapters

1. **Create a new HTML file** in the appropriate directory:
   ```
   chapters/html/my-chapter.html
   chapters/css/my-chapter.html
   chapters/javascript/my-chapter.html
   ```

2. **Use semantic markup** with proper formatting:
   ```html
   <h3>Chapter Title</h3>
   <p>Introduction text...</p>
   
   <h4>Subheading</h4>
   <p>Explanation...</p>
   
   <pre><code>code example</code></pre>
   
   <div class="important-box">
     <p><strong>Important:</strong> Key point here</p>
   </div>
   ```

3. **Update the chapter list** in `js/app.js`:
   ```javascript
   this.chapters = {
     html: [
       { title: 'My New Chapter', id: 'my-chapter' },
       // ... existing chapters
     ]
   };
   ```

4. **Browser automatically loads** the new chapter when selected from the TOC

### Chapter Template

Use this template for new chapters:

```html
<h3>Chapter Title</h3>
<p>Introduction or overview of the topic.</p>

<h4>Key Concept 1</h4>
<p>Explanation with examples.</p>

<pre><code>code example 1
code example 2</code></pre>

<h4>Key Concept 2</h4>
<p>More detailed explanation.</p>

<div class="important-box">
  <p><strong>Key Point:</strong> Something students should remember.</p>
</div>

<p>Concluding thoughts or next steps.</p>
```

### Styling Custom Content

The `chapter-content` class has built-in styling for:
- `h3` - Section headings (blue color)
- `h4` - Subsection headings
- `p` - Paragraphs with proper spacing
- `ul`, `ol` - Lists with indentation
- `code` - Inline code with background
- `pre` - Code blocks with copy/run buttons
- `.important-box` - Draggable highlight boxes

### Modifying the Editor Behavior

Edit `js/editor.js` to customize:
- Preview iframe sandbox settings
- Code formatting or syntax highlighting
- Default example code
- Editor panel layout

### Theme Customization

Modify CSS variables in `css/styles.css`:

```css
:root {
  --primary: #0066cc;
  --primary-dark: #0052a3;
  --secondary: #ff6b35;
  --bg-light: #ffffff;
  /* ... more variables */
}
```

## How It Works

### Architecture

**js/app.js** - Main Application
- Loads chapter data structure
- Handles AJAX chapter loading via fetch
- Manages sidebar TOC with expand/collapse
- Implements search/filtering
- Handles navigation and theme switching
- Console warnings for missing chapter files

**js/editor.js** - Interactive Editor
- Attaches Run/Copy buttons to code blocks
- Manages HTML/CSS/JS editor textareas
- Updates iframe preview in real-time
- Implements copy-to-clipboard functionality
- Properly sandboxes the iframe

**css/styles.css** - Complete Design System
- CSS Variables for theming
- Flexbox and Grid layouts
- Responsive breakpoints
- Glass-morphism effects
- Gradient backgrounds and blob effects
- Dark mode support with CSS custom properties
- Smooth transitions and animations

**index.html** - Page Structure
- Sidebar with expandable TOC and search
- Main content area with chapter view
- Editor panel with 3-column layout (HTML/CSS/JS inputs + preview)
- Mobile toggle button
- Theme toggle in sidebar header

### Data Flow

1. **Page Load** → `app.js` initializes
2. **Chapter Selection** → Fetch `chapters/{section}/{id}.html`
3. **Content Display** → Rendered in `#chapter-content`
4. **Editor Attachment** → `editor.js` adds controls to code blocks
5. **User Interaction** → Click Run/Copy or edit code
6. **Live Preview** → iframe updates via `EditorHelper.updatePreview()`

## Features in Detail

### Chapter Loading with Logging

Missing chapter files are logged to console:
```javascript
console.warn(`Chapter file not found: chapters/html/example.html`);
```

### Responsive Behavior

- **Desktop**: Sidebar fixed width (280px), main content fills remaining space
- **Tablet**: Same layout, adjusted padding
- **Mobile**: Sidebar overlays full screen with toggle button, can be dismissed by clicking main content

### Editor Preview Sandbox

The iframe is sandboxed with:
- `allow-scripts` - Runs JavaScript
- `allow-same-origin` - Accesses local resources
- Prevents access to parent window for security

### Drag-and-Drop Important Boxes

Important boxes have `draggable="true"` and can be repositioned (browser default drag behavior).

## Browser Support

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support
- IE 11: Not supported (uses modern JavaScript features)

## Performance Considerations

- Chapters load on-demand (AJAX) - doesn't load all at once
- CSS and JS are external files (browser caching)
- Scrollbar styling is optimized
- no heavy dependencies - pure vanilla JavaScript
- Responsive images and lazy considerations built in

## Accessibility Features

- Semantic HTML structure for screen readers
- Keyboard navigation throughout
- Color-invert not needed, contrast ratios meet WCAG standards
- Alt text recommendations in chapters
- Form labels in editor panel

## Future Enhancement Ideas

- 📝 **Syntax Highlighting**: Add Highlight.js or Prism.js for code
- 🎯 **Quiz Features**: Add practice quizzes (though removed per requirements)
- 💾 **Code Save**: Save code snippets to browser storage
- 🔗 **Social Sharing**: Share specific chapters
- 📝 **Notes Feature**: Let students take notes on chapters
- 🎓 **Progress Tracking**: Track viewed chapters
- 🌐 **Offline Mode**: Service Worker for offline access
- 🎨 **Code Themes**: Multiple syntax highlighting themes

## License

This is an educational learning platform. Feel free to use, modify, and extend for educational purposes.

## Notes for Developers

- All files are static - no backend required
- Data persists via localStorage (theme preference)
- Chapter structure is easily extensible
- No build process needed - run directly
- All CSS is self-contained, no framework dependencies
- JavaScript uses modern ES6+ features

---

**Built with ❤️ for learning web development**
