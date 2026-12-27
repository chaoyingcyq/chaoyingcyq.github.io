// @ts-check
import { defineConfig } from 'astro/config';

// For a user site (https://<username>.github.io), leave `base` unset.
// For a project repo (https://<username>.github.io/<repo-name>), uncomment
// and set `base: '/<repo-name>'`.
export default defineConfig({
  site: 'https://chaoyingcyq.github.io',
  // base: '/academic-portfolio',
  trailingSlash: 'ignore',
});
