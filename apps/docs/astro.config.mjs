// @ts-check
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

import react from '@astrojs/react';
import vue from '@astrojs/vue';
import svelte from '@astrojs/svelte';

import lucode from 'lucode-starlight';

export default defineConfig({
  vite: {
    plugins: [{
      name: 'lesx-docs-appearance',
      enforce: 'pre',
      resolveId(id, importer) {
        if ((id === 'lesx/styles' || id === 'lesx/icons') && importer?.includes('/lucode-starlight/components/overrides/')) {
          return this.resolve(id, fileURLToPath(import.meta.url), { skipSelf: true });
        }
        // Lucode imports its picker directly, so the Starlight override only reaches other callers.
        // Search uses the CommandMenu design (src/components/DocsSearch.astro) instead of Pagefind's modal.
        if (id === './Search.astro' && importer?.includes('/lucode-starlight/components/overrides/Header.astro')) {
          return fileURLToPath(new URL('./src/components/DocsSearch.astro', import.meta.url));
        }
        if (id === './ThemeSelect.astro' && importer?.includes('/lucode-starlight/components/overrides/Header.astro')) {
          return fileURLToPath(new URL('./src/components/DocsAppearance.astro', import.meta.url));
        }
      },
      load(id) {
        const override = '/lucode-starlight/components/overrides/';
        if (id.endsWith(override + 'parts/Drawer.astro')) {
          return readFileSync(id, 'utf8')
            .replace('popover="auto" id="drawer"', 'popover="auto" id="drawer" role="dialog" aria-label="Navigation"')
            .replace('class="sheet-overlay"', 'class="sheet-overlay" aria-hidden="true" tabindex="-1"')
            .replace('class="drag-icon"', 'class="drag-icon" aria-label="Close navigation" autofocus');
        }
        if (id.endsWith(override + 'Header.astro')) {
          // In the header, not the sidebar: ui-sdk popups inside Lucode's sidebar lock the page in a layout loop.
          const picker = fileURLToPath(new URL('./src/components/FrameworkSelect.astro', import.meta.url));
          return readFileSync(id, 'utf8')
            .replace('---\n', `---\nimport FrameworkSelect from ${JSON.stringify(picker)};\n`)
            .replace('<NavBar />', '<NavBar />\n    <FrameworkSelect />')
            .replace('margin-left: calc(var(--spacing) * 1);', 'margin-inline-start: 0;')
            .replace('padding-left: calc(var(--spacing) * 3);', 'padding-inline-start: calc(0.5rem + 1px);')
            .replace('left: 0;', 'inset-inline-start: 0;');
        }
        if (!id.endsWith(override + 'SocialIcons.astro')) return;

        const markup = readFileSync(id, 'utf8')
          .replace('class="sl-flex button" data-variant="ghost"', 'class={buttonClass({ variant: "quiet", size: "md" }, "lesx-icon-button")} title={label}');

        // Keep Lucode's search and link wiring while letting the Lesx button recipe style the controls.
        return markup
          .replace('---\n', '---\nimport { buttonClass } from "lesx/styles";\n')
          .replace('<style>', '<style>\n@layer lesx.reset {')
          .replace('</style>', '}\n</style>');
      },
    }],
  },
  integrations: [starlight({
    title: 'Lesx UI',
    customCss: ['./src/styles/appearance.css'],
    // Copy buttons are rendered as Lesx IconButtons by DocsAppearance.astro.
    expressiveCode: { frames: { showCopyToClipboardButton: false } },
    head: [{
      // Fetch the font with the HTML, before the CSS asks for it, so text renders in Allo on first paint.
      tag: 'link',
      attrs: { rel: 'preload', href: '/fonts/AlloVariableFriendly.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
    }, {
      tag: 'script',
      content: `(() => {
        const root = document.documentElement;
        const palette = localStorage.getItem('lesx-docs-palette');
        if (['blue', 'violet', 'green', 'amber', 'rose'].includes(palette)) root.dataset.docsPalette = palette;
        const savedTheme = localStorage.getItem('starlight-theme');
        root.dataset.themeChoice = savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : 'system';
        if (localStorage.getItem('lesx-docs-press') === 'off') root.style.setProperty('--lesx-press-scale', '1');
        const radius = localStorage.getItem('lesx-docs-radius');
        if (/^\\d*\\.?\\d+rem$/.test(radius || '')) root.style.setProperty('--lesx-radius', radius);
        let framework = 'react';
        try { framework = localStorage.getItem('lesx-docs-framework') || framework; } catch {}
        root.dataset.framework = ['react', 'vue', 'svelte', 'web'].includes(framework) ? framework : 'react';
        const sync = () => { root.dataset.lesxTheme = root.dataset.theme === 'light' ? 'light' : 'dark'; };
        new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
        sync();
      })();`,
    }],
    social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/erayjs/lesx' }],
    sidebar: [
      {
        label: 'Guides',
        items: [
          { label: 'Quick Start', slug: 'guides/quick-start' },
          { label: 'Installation', slug: 'guides/installation' },
        ],
      },
      {
        label: 'Customization',
        items: [{ autogenerate: { directory: 'customization' } }],
      },
      {
        label: 'UI for Agents',
        items: [{ autogenerate: { directory: 'ui-for-agents' } }],
      },
      {
        label: 'Components',
        items: [{ autogenerate: { directory: 'components' } }],
      },
      {
        label: 'Charts',
        items: [{ autogenerate: { directory: 'charts' } }],
      },
    ],
    plugins: [
      lucode({
        navLinks: [
          { label: 'Docs', link: '/guides/quick-start/' },
        ],
      }),
    ]
  }), react(), vue(), svelte()],
});
