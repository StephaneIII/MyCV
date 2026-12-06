# MyCV

A React CV implemented three times to compare Bootstrap, Bulma, and Tailwind CSS. Each version includes a dark-mode toggle.

## Live site

[View MyCV on GitHub Pages](https://stephaneiii.github.io/MyCV/)

- [Bootstrap version](https://stephaneiii.github.io/MyCV/bootstrap/)
- [Bulma version](https://stephaneiii.github.io/MyCV/bulma/)
- [Tailwind CSS version](https://stephaneiii.github.io/MyCV/tailwind/)

## Run locally

Install Node.js and npm, then choose a version:

```powershell
cd Bootstrap
# Alternatively: cd Bulma or cd TailwindCSS
npm ci
npm run dev
```

Open the address printed by Vite. Run `npm run build` in the same directory to create a production build.

Each version has a reusable `Skill` card in its `Components` directory. Pass `title`, `description`, and `level` props to display a skill. Bootstrap and Bulma use their card components; Tailwind CSS uses utility classes.

## Deployment

GitHub Actions builds all three versions and deploys them to GitHub Pages when changes are pushed to `main`.
