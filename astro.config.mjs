// @ts-check
import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// For a user site (https://<username>.github.io), leave `base` unset.
// For a project repo (https://<username>.github.io/<repo-name>), uncomment
// and set `base: '/<repo-name>'`.
export default defineConfig({
  site: 'https://chaoyingcyq.github.io',
  // base: '/academic-portfolio',
  trailingSlash: 'ignore',
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  },
});
