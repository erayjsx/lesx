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
  // The dev toolbar sits over the mobile bottom tab bar.
  devToolbar: { enabled: false },
  vite: {
    plugins: [{
      name: 'lesx-docs-appearance',
      enforce: 'pre',
      resolveId(id, importer) {
        if ((id === 'lesx-ui/styles' || id === 'lesx-ui/icons') && importer?.includes('/lucode-starlight/components/overrides/')) {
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
        if (id.endsWith(override + 'SiteTitle.astro')) {
          return readFileSync(id, 'utf8')
            .replace('</a>', '    <span class="lesx-badge docs-beta-badge" data-size="sm">Beta</span>\n</a>');
        }
        if (id.endsWith(override + 'Header.astro')) {
          // In the header, not the sidebar: ui-sdk popups inside Lucode's sidebar lock the page in a layout loop.
          const picker = fileURLToPath(new URL('./src/components/FrameworkSelect.astro', import.meta.url));
          return readFileSync(id, 'utf8')
            .replace('---\n', `---\nimport FrameworkSelect from ${JSON.stringify(picker)};\nimport MobileTabBar from ${JSON.stringify(fileURLToPath(new URL('./src/components/MobileTabBar.astro', import.meta.url)))};\n`)
            .replace('<NavBar />', '<NavBar />\n    <FrameworkSelect />\n    <MobileTabBar />')
            .replace('margin-left: calc(var(--spacing) * 1);', 'margin-inline-start: 0;')
            .replace('padding-left: calc(var(--spacing) * 3);', 'padding-inline-start: calc(0.5rem + 1px);')
            .replace('left: 0;', 'inset-inline-start: 0;');
        }
        if (id.endsWith(override + 'parts/MobileMenuToggle.astro')) {
          // The menu toggle becomes a Lesx quiet icon button; its reset styles drop to the lowest Lesx layer.
          return '---\nimport { buttonClass } from "lesx-ui/styles";\nimport { Menu, renderIcon } from "lesx-ui/icons";\n---\n' + readFileSync(id, 'utf8')
            .replace('<button class="show-modal"', '<button class={buttonClass({ variant: "quiet", size: "md" }, "lesx-icon-button show-modal")} aria-label="Toggle menu"')
            .replace(/<svg[\s\S]*?<\/svg>/, '<Fragment set:html={renderIcon(Menu, { size: 18 })} />')
            .replace('<style>', '<style>\n@layer lesx.reset {')
            .replace('</style>', '}\n</style>');
        }
        if (!id.endsWith(override + 'SocialIcons.astro')) return;

        const markup = readFileSync(id, 'utf8')
          .replace('class="sl-flex button" data-variant="ghost"', 'class={buttonClass({ variant: "quiet", size: "md" }, "lesx-icon-button")} title={label}');

        // Keep Lucode's search and link wiring while letting the Lesx button recipe style the controls.
        return markup
          .replace('---\n', '---\nimport { buttonClass } from "lesx-ui/styles";\n')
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
    favicon: '/favicon-light.png',
    head: [{
      // Light-scheme browsers get the blue mark (favicon option above), dark ones the white mark.
      tag: 'link',
      attrs: { rel: 'icon', type: 'image/png', href: '/favicon-light.png', media: '(prefers-color-scheme: light)' },
    }, {
      tag: 'link',
      attrs: { rel: 'icon', type: 'image/png', href: '/favicon-dark.png', media: '(prefers-color-scheme: dark)' },
    }, {
      // Fix the cascade-layer order before any stylesheet: the build splits CSS into chunks and a
      // lesx chunk loads first, which would otherwise rank its layers below starlight/lucode.
      tag: 'style',
      content: '@layer starlight, lucode, ui-sdk, lesx.reset, lesx.tokens, lesx.base, lesx.components, lesx.utilities;',
    }, {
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
    social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/erayjsx/lesx' }],
    sidebar: [
      {
        label: 'Guides',
        items: [
          { label: 'Quick Start', slug: 'guides/quick-start' },
          { label: 'Preview', slug: 'preview' },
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
          { label: 'Sounds', link: '/guides/quick-start/' },
          { label: 'Theme Editor', link: '/guides/quick-start/' },
          { label: 'Preview', link: '/preview/' },
        ],
      }),
    ]
  }), react(), vue(), svelte()],
});
