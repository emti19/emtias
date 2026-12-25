# Portfolio of Emtiasur Rahman

React, Tailwind CSS and Vite. Needs Node 22 or newer.

## Run it

    npm install
    npm run dev

Open the address it prints. The page updates as you save files.

## Change things

| To change | Edit |
| --- | --- |
| Bio, jobs, degrees, projects, publications, skills, links | `src/data/site.js` |
| An article, or add one | a markdown file in `src/content/writing` |
| Colours and fonts | the top of `src/index.css` |
| Photo | replace `public/images/portrait.jpg` (4:5 portrait) |
| CV | replace `public/Emtiasur-Rahman-CV-Resume.pdf` |
| Menu | `src/components/Header.jsx` |
| Order of the sections | `src/pages/Home.jsx` |

A new article starts with these lines, then the text:

    ---
    title: My title
    date: 2027-01-15
    lang: en
    summary: One or two sentences for the home page.
    ---

The file name becomes its address: `my-post.md` is served at `/writing/my-post`.
Put images in `public/images` and write them as `![Description](images/name.png)`.

## Publish on Netlify

    npm run build

Then drag the `dist` folder onto your site's Deploys page. If you connect a Git
repository instead, set the build command to `npm run build` and the publish
directory to `dist`. `public/_redirects` makes direct links to articles work.

## Publish on GitHub Pages

For the root URL `https://emti19.github.io/`, the repository must be named
`emti19.github.io`. Rename this repository or move the site to a repository
with that name. Then set **Pages → Build and deployment → Source** to **GitHub
Actions**. The workflow builds and deploys `dist` whenever you push to `main`.
It selects the asset path for either the `emtias` project site or the
`emti19.github.io` root site and publishes a `404.html` fallback for article
links.
