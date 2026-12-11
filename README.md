# Clara Ferreira — Portfolio

Personal portfolio of Clara Ferreira, Product Designer (fintech, payments and SaaS).

The site is a handful of static files served by Vercel: Home, About and two case studies (Design Confidence Checker and Subscription Management), each with a live, clickable prototype. Names and figures inside the prototypes are fictional.

## Structure

```
index.html                  built site: every page, styles and page logic
img/                        photos, screenshots, logos and project recordings
billing/index.html          Subscription Management prototype
checker/                    Design Confidence Checker prototype
Clara-Ferreira-Resume.pdf   resume linked from the menu and footer
scripts/build.py            copies src/ into the files above
src/                        the files you edit (index.html, img/, billing/, prototype/checker/, resume)
.ux-profile.md, CLAUDE.md   design rules for UI work (look, accessibility, voice, icons)
```

## Editing

1. Change files in `src/`.
2. Run `python3 scripts/build.py` (Python 3.8+, no dependencies).
3. Commit both your `src/` changes and the rebuilt files at the root.

## Publishing

Vercel deploys the repository root on every push to `main`. Pull requests get a preview link.
