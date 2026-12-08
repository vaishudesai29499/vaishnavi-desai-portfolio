# Launch checklist

## Before you build
- [ ] Add `profile.webp` to `src/data/images/` (hero badge photo)
- [ ] Optional: add project screenshots named after the project ids (see `src/data/images/README.md`)
- [ ] Optional: once you have a domain, add `<link rel="canonical">`, `og:url` and `og:image` to `index.html`
- [ ] `npm run build` must finish with no TypeScript errors

## After deploy
- [ ] Open the live URL on a real phone
- [ ] Lighthouse (Chrome DevTools): aim for 90+ in Performance, Accessibility, SEO
- [ ] Test the link preview in LinkedIn Post Inspector and WhatsApp
