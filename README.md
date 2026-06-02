# Linktree UI Slicing — Step by Step

A teaching project that recreates a Linktree-style profile card from a design,
built incrementally so each concept can be explained on its own.

Each **checkpoint** lives on its own branch. Switch branches to move through the lesson:

```bash
git checkout 01-html-structure   # Semantic HTML skeleton (no CSS yet)
git checkout 02-layout-base      # CSS reset, phone frame, gradient background
git checkout 03-profile-section  # Avatar, name, tagline
git checkout 04-link-buttons     # The 4 rounded link buttons + hover
git checkout 05-social-icons     # Inline SVG social icons row
git checkout 06-js-interactivity # Data-driven links + click feedback (JS)
```

Each branch is a **complete, runnable state** of the page at that stage — open
`index.html` in a browser to see it.

## How to teach with this

1. Start on `01-html-structure` and explain *structure before style*.
2. Move forward one branch at a time. Run `git diff 01-html-structure 02-layout-base`
   to show students exactly what changed between steps.

## Design reference

- Mobile profile card: orange→dark gradient, circular photo, name + tagline,
  4 link buttons (Github, Blog, Portfolio, My Resume), 3 social icons.
- Profile photo: `assets/ben.png`
