# Contributing Guide

This document explains how the team should work with this repository to avoid conflicts and keep things clean.

---

## Branch Strategy

We use a simple branch model:

```
main          ← stable, working code only
├── dev       ← integration branch (merge here first)
│   ├── feature/your-feature-name
│   ├── explore/topic-you-are-studying
│   └── fix/description-of-fix
```

- **Never push directly to `main`.**
- Work on your own branch, then open a Pull Request to `dev`.
- `dev` gets merged into `main` only after everyone has reviewed it.

---

## Naming Your Branch

Use lowercase with hyphens. Prefix with the type:

| Prefix | When to use |
|---|---|
| `feature/` | Adding new functionality |
| `explore/` | Notes, experiments, learning |
| `fix/` | Fixing something broken |
| `docs/` | Documentation only changes |

Examples:
```
explore/remotion-transitions
feature/text-animation-component
docs/update-setup-guide
```

---

## Commit Messages

Write commit messages that describe *what* changed and *why*, not *how*.

**Good:**
```
Add fade-in animation to title card

The title was appearing abruptly. Added a 20-frame opacity interpolation
to make the intro feel smoother.
```

**Not helpful:**
```
updated stuff
fixed bug
changes
```

Use the format:
```
Short summary (max 72 characters)

Optional longer description if needed. Explain the motivation.
Wrap lines at 72 characters.
```

---

## Pull Request Rules

1. Every PR needs at least **1 reviewer** (any teammate).
2. Describe what you did and why in the PR description.
3. Do not merge your own PR without a review.
4. Resolve all review comments before merging.

---

## Folder Conventions

- Each new exploration or sub-project goes into `projects/` with a numbered prefix: `02-`, `03-`, etc.
- Learning notes and references go into `docs/`.
- Do **not** commit `node_modules/`, rendered video files, or `.env` files. The `.gitignore` handles most of this, but double-check before committing.

---

## Asking for Help

If you are stuck:
1. Check `SETUP.md` troubleshooting section first.
2. Search the issue if it is a known package problem.
3. Open a GitHub Issue in this repository with the error message and what you already tried — this keeps knowledge shared.
