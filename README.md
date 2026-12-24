# Portfolio

React, TypeScript, Tailwind CSS, Motion and Vite. Three pages: About, Timeline, Projects.

    npm install
    npm run dev       # local preview
    npm run build     # static site in dist/

Upload `dist/` to any static host (GitHub Pages, Vercel, Netlify).

- Text, contact links, stack and timeline: `src/data/profile.ts`
- Featured projects: `src/data/projects.ts`
- The repository list is read from the GitHub API in the visitor's browser.
