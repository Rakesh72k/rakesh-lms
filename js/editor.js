// Editor and Try It functionality
class EditorHelper {
  static attachExampleControls() {
    // Find all <pre><code> blocks and add Run/Copy controls
    const preBlocks = document.querySelectorAll('.chapter-content pre');
    
    preBlocks.forEach((preBlock, index) => {
      // Remove if controls already exist
      const existingControls = preBlock.parentElement.querySelector('.code-block-controls');
      if (existingControls) return;

      // Create controls container
      const controls = document.createElement('div');
      controls.className = 'code-block-controls';

      // Copy button
      const copyBtn = document.createElement('button');
      copyBtn.className = 'code-btn';
      copyBtn.textContent = 'Copy';
      copyBtn.addEventListener('click', () => {
        const code = preBlock.textContent;
        navigator.clipboard.writeText(code).then(() => {
          const originalText = copyBtn.textContent;
          copyBtn.textContent = 'Copied!';
          setTimeout(() => {
            copyBtn.textContent = originalText;
          }, 2000);
        });
      });

      controls.appendChild(copyBtn);
      preBlock.style.position = 'relative';
      preBlock.appendChild(controls);
    });
  }

  static populateEditor(code, sourceBlock) {
    // Detect code type based on content or block class
    const content = code.toLowerCase();
    let htmlCode = '';
    let cssCode = '';
    let jsCode = '';

    if (content.includes('<') && content.includes('>')) {
      htmlCode = code;
    } else if (content.includes('selector') || content.includes('{') && content.includes('}') && !content.includes('function')) {
      cssCode = code;
    } else {
      jsCode = code;
    }

    // Get editor textareas
    const htmlTA = document.getElementById('editor-html');
    const cssTA = document.getElementById('editor-css');
    const jsTA = document.getElementById('editor-js');

    if (htmlTA) htmlTA.value = htmlCode || htmlTA.value;
    if (cssTA) cssTA.value = cssCode || cssTA.value;
    if (jsTA) jsTA.value = jsCode || jsTA.value;

    // Auto-run the preview
    EditorHelper.updatePreview();

    // Scroll to editor
    const editorPanel = document.querySelector('.editor-panel');
    if (editorPanel) {
      editorPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  static updatePreview() {
    const htmlTA = document.getElementById('editor-html');
    const cssTA = document.getElementById('editor-css');
    const jsTA = document.getElementById('editor-js');
    const preview = document.getElementById('preview-iframe');

    if (!preview) return;

    const html = htmlTA?.value || '';
    const css = cssTA?.value || '';
    const js = jsTA?.value || '';

    // Create complete HTML document
    const completeHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            margin: 20px;
            line-height: 1.6;
          }
          ${css}
        </style>
      </head>
      <body>
        ${html}
        <script>
          ${js}
        </script>
      </body>
      </html>
    `;

    // Write to iframe
    preview.contentDocument.open();
    preview.contentDocument.write(completeHTML);
    preview.contentDocument.close();
  }

  static copyCode(elementId) {
    const textarea = document.getElementById(elementId);
    if (!textarea) return;

    const code = textarea.value;
    navigator.clipboard.writeText(code).then(() => {
      // Code copied successfully
    }).catch(() => {
      // Fallback for older browsers
      textarea.select();
      document.execCommand('copy');
    });
  }
}

// Setup editor event listeners when the editor panel is created
function setupEditorListeners() {
  const htmlTA = document.getElementById('editor-html');
  const cssTA = document.getElementById('editor-css');
  const jsTA = document.getElementById('editor-js');

  [htmlTA, cssTA, jsTA].forEach(ta => {
    ta?.addEventListener('input', () => EditorHelper.updatePreview());
  });

  const runBtn = document.getElementById('editor-run-btn');
  runBtn?.addEventListener('click', () => EditorHelper.updatePreview());

  const copyHtmlBtn = document.getElementById('copy-html-btn');
  copyHtmlBtn?.addEventListener('click', () => EditorHelper.copyCode('editor-html'));

  const copyCssBtn = document.getElementById('copy-css-btn');
  copyCssBtn?.addEventListener('click', () => EditorHelper.copyCode('editor-css'));

  const copyJsBtn = document.getElementById('copy-js-btn');
  copyJsBtn?.addEventListener('click', () => EditorHelper.copyCode('editor-js'));
}

// Initialize editor listeners after chapter loads
const originalInit = window.app?.init;
if (window.app) {
  window.app.init = function() {
    originalInit?.call(this);
  };
}

document.addEventListener('DOMContentLoaded', () => {
  // Watch for changes to chapter-content and setup editor listeners
  const observer = new MutationObserver(() => {
    setTimeout(() => {
      setupEditorListeners();
      EditorHelper.attachExampleControls();
    }, 100);
  });

  observer.observe(document.getElementById('chapter-content'), {
    childList: true,
    subtree: true,
  });
});

// Make updatePreview accessible when textareas trigger change
document.addEventListener('DOMContentLoaded', () => {
  // Delegate changes from textareas
  setTimeout(() => {
    setupEditorListeners();
  }, 500);
});
