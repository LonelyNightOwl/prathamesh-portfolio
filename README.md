# Prathamesh M. Naik — Portfolio

Frontend-only portfolio built with React, TypeScript, Vite and Lucide React.

## Navigation

The portfolio uses one editorial homepage with anchored sections for Home,
About, Experience, Projects, Publications, Skills, Certifications, Photography
and Contact. The sticky menu links to Photography; Contact remains in the final
section without a separate menu item. No server-side routing is required.

## Run locally

```sh
npm install
npm run dev
```

## Production build

```sh
npm run build
npm run preview
```

## Update portfolio content

Edit `src/data/portfolio.ts` to update profile details, experience, projects,
project technology stacks and links, publications, skills, certifications and
photography.

- The homepage uses `public/images/pmn-portrait.jpeg` as its monochrome hero
  portrait. Replace it and update `visualAssets.portrait` in
  `src/data/portfolio.ts` to use another image.
- Set `profile.email`, `linkedinUrl`, `githubUrl` and `resumeUrl` to real values.
  Leave values `null` until ready; unavailable links stay non-clickable.
- Set project, publication and certification URLs independently. Empty links
  stay hidden.
- Add project stack details only after confirming each project's technologies.
- Put personal photos and resume in `public/`. Set each photo `src` to a
  relative path such as `./images/my-photo.jpg`.
- The Photography page shows a coming-soon design until personal photos are
  ready. It does not present stock images as personal work.
- No DOI, publication URL, project link, credential URL or achievement was
  invented.

## Deploy to Vercel

Import the repository into Vercel. Vercel detects Vite automatically. Use
`npm run build` as the build command and `dist` as the output directory.

## Deploy to GitHub Pages

Push to the `main` branch. The workflow at
`.github/workflows/deploy.yml` builds the site and deploys `dist` to GitHub
Pages. Enable GitHub Actions as the Pages deployment source in repository
settings. Vite uses relative asset paths for project-site URLs.

## Before sharing

Add verified project technologies and available links, publication and
credential URLs, working email/social profiles, resume file, and personal
photographs. Review experience and certification details for accuracy.
