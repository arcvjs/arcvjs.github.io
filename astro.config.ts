import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { rehypeMermaid } from 'rehype-beautiful-mermaid';
import expressiveCode, { type RehypeExpressiveCodeOptions } from 'rehype-expressive-code';
import tailwindcss from '@tailwindcss/vite';
import pagefind from 'astro-pagefind';
import sirv from 'sirv';

export default defineConfig({
  site: 'https://arcvjs.my.id',
  integrations: [mdx(), pagefind()],
  markdown: {
    syntaxHighlight: false,
    processor: unified({
      smartypants: false,
      remarkPlugins: [remarkMath],
      rehypePlugins: [
        rehypeKatex,
        [rehypeMermaid, { className: 'diagram' }],
        [expressiveCode, {
          themes: ['github-light', 'github-dark'],
          useDarkModeMediaQuery: false,
          themeCssSelector: theme => `[data-theme="${theme.type}"]`,
          styleOverrides: { borderRadius: '5px', codeFontSize: '0.91rem' },
        } satisfies RehypeExpressiveCodeOptions],
      ],
    }),
  },
  devToolbar: { enabled: false },
  vite: {
    plugins: [
      tailwindcss(),
      {
        name: 'legacy-directory-indexes',
        configureServer(server) {
          // Vite serves public files by exact path, but Hugo links to directories.
          server.middlewares.use(sirv('public', { dev: true }));
        },
      },
    ],
  },
});
