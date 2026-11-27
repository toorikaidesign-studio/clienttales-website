import { defineConfig } from 'tinacms';

// TinaCMS edits the Markdown blog posts in src/content/blog.
// Editors sign in at https://clienttales.com/admin/ (Tina Cloud, free plan: up to 2 users).
// Saving a post commits it to GitHub, and Hostinger rebuilds the site automatically.

const branch =
  process.env.GITHUB_BRANCH ||
  process.env.HEAD ||
  'main';

export default defineConfig({
  branch,
  clientId: process.env.TINA_CLIENT_ID || process.env.PUBLIC_TINA_CLIENT_ID || null, // from app.tina.io
  token: process.env.TINA_TOKEN || null,                                            // read-only token from app.tina.io

  build: {
    outputFolder: 'admin',
    publicFolder: 'public',
  },
  media: {
    tina: {
      mediaRoot: 'uploads',
      publicFolder: 'public',
    },
  },
  schema: {
    collections: [
      {
        name: 'post',
        label: 'Blog posts',
        path: 'src/content/blog',
        format: 'md',
        ui: {
          filename: {
            // Turn the title into a clean URL slug, e.g. "How to ask..." -> how-to-ask
            slugify: (values) =>
              (values?.title || 'new-post')
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/(^-|-$)/g, ''),
          },
        },
        defaultItem: () => ({
          author: 'ClientTales team',
          category: 'Collecting',
          pubDate: new Date().toISOString(),
          coverSymbol: '“ ”',
          draft: true,
        }),
        fields: [
          { type: 'string', name: 'title', label: 'Title (aim for under 60 characters)', isTitle: true, required: true },
          {
            type: 'string', name: 'description', label: 'Meta description (120–160 characters)', required: true,
            ui: { component: 'textarea', validate: (v) => (v && v.length > 170 ? 'Keep it under 170 characters' : undefined) },
          },
          { type: 'datetime', name: 'pubDate', label: 'Publish date', required: true },
          { type: 'datetime', name: 'updatedDate', label: 'Last updated (optional)' },
          { type: 'string', name: 'author', label: 'Author', required: true },
          {
            type: 'string', name: 'category', label: 'Category', required: true,
            options: ['Collecting', 'Case studies', 'Growth', 'For agencies'],
          },
          { type: 'image', name: 'cover', label: 'Cover image (1200×630, optional)' },
          { type: 'string', name: 'coverSymbol', label: 'Cover symbol (used when there is no image)' },
          { type: 'number', name: 'readingTime', label: 'Reading time in minutes (leave empty to calculate)' },
          { type: 'boolean', name: 'draft', label: 'Draft (hide from the live site)' },
          { type: 'rich-text', name: 'body', label: 'Article', isBody: true },
        ],
      },
    ],
  },
});
