import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'portfolio-canonical-url',
      transformIndexHtml(html) {
        // Social crawlers read built HTML without running the React application.
        // Prefer a deliberate site URL, then Vercel's stable production project URL.
        const siteUrl = (process.env.VITE_SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || '')
          .trim()
          .replace(/\/$/, '')
        if (!siteUrl) return html

        const canonicalUrl = /^https?:\/\//i.test(siteUrl) ? siteUrl : `https://${siteUrl}`
        return html.replace(
          '</head>',
          `    <link rel="canonical" href="${canonicalUrl}" />\n    <meta property="og:url" content="${canonicalUrl}" />\n    <script type="application/ld+json">{"@context":"https://schema.org","@type":"WebSite","url":"${canonicalUrl}"}</script>\n  </head>`,
        )
      },
    },
  ],
})
