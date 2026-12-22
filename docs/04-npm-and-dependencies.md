# Understanding npm, package.json, and the Lockfile

This document goes deeper into how Node.js dependency management actually works. Understanding this will save you hours of debugging and confusion.

---

## The Big Picture

When you write a JavaScript project, you use code written by others (called **packages** or **dependencies**). These live on a registry called [npmjs.com](https://npmjs.com) — over 2 million packages. `npm` (Node Package Manager) is the tool that downloads them.

The challenge: your project depends on Package A, which depends on Package B version 2, which depends on Package C version 1.4. Now your teammate installs, and Package C has released version 1.5 overnight. Now you have different code running. This is called **dependency hell** and it caused real production outages at real companies before lockfiles existed.

The solution: `package-lock.json`.

---

## `package.json` — The Manifest

This file describes your project. The most important sections:

```json
{
  "name": "01-hello-remotion",
  "version": "0.1.0",
  "private": true,

  "scripts": {
    "dev": "remotion studio",
    "build": "tsc",
    "render": "remotion render src/index.ts HelloRemotionScene out/hello.mp4"
  },

  "dependencies": {
    "remotion": "4.0.290",
    "react": "18.3.1"
  },

  "devDependencies": {
    "typescript": "5.6.3",
    "@types/react": "18.3.12"
  },

  "engines": {
    "node": ">=20.0.0"
  }
}
```

### `dependencies` vs `devDependencies`

| Section | What goes here | Installed when |
|---|---|---|
| `dependencies` | Code needed to *run* the project (Remotion, React) | Always |
| `devDependencies` | Code only needed during *development* (TypeScript, linters, type definitions) | Only in dev (`npm install`), skipped with `npm install --omit=dev` |

### Version ranges — the hidden complexity

npm uses **semantic versioning** (semver): `MAJOR.MINOR.PATCH`
- `MAJOR` — breaking changes
- `MINOR` — new features, backwards compatible
- `PATCH` — bug fixes only

The version string in `package.json` can be a *range*, not just an exact version:

| Symbol | Example | Meaning |
|---|---|---|
| exact | `"4.0.290"` | Only this exact version |
| `^` (caret) | `"^4.0.290"` | >=4.0.290 and <5.0.0 (most common default) |
| `~` (tilde) | `"~4.0.290"` | >=4.0.290 and <4.1.0 (patch updates only) |
| `*` | `"*"` | Any version (dangerous — never use in real projects) |
| `>=` | `">=18.0.0"` | That version or higher |

In our project, versions are **exact** (no `^` or `~`). This is intentional — Remotion's docs actually recommend this because Remotion's packages must all be on the same version and a range could let them drift.

> **Hidden detail:** When you run `npm install somepackage`, npm adds it with `^` by default. To add an exact version: `npm install somepackage --save-exact`. To make exact the default for all installs, run: `npm config set save-exact true`

---

## `package-lock.json` — The Lockfile

This file is **automatically generated and managed by npm**. You should never edit it by hand. It records:

- The exact resolved version of every package (yours + all transitive dependencies)
- The exact URL it was downloaded from
- The integrity hash (a checksum to verify the download was not tampered with)

```json
{
  "name": "01-hello-remotion",
  "lockfileVersion": 3,
  "requires": true,
  "packages": {
    "node_modules/remotion": {
      "version": "4.0.290",
      "resolved": "https://registry.npmjs.org/remotion/-/remotion-4.0.290.tgz",
      "integrity": "sha512-abc123...",
      "dependencies": {
        "react": "^18.0.0"
      }
    }
    ...
  }
}
```

### What `npm install` actually does (step by step)

1. Reads `package-lock.json` (if it exists)
2. For each package: checks if `node_modules/` already has that exact version
3. If yes → skips download (uses cache)
4. If no → downloads from the registry, verifies the integrity hash
5. Writes all packages into `node_modules/`

If there is **no** lockfile yet (first ever install), npm resolves the ranges in `package.json`, picks the latest matching version for everything, downloads it, and *creates* `package-lock.json`.

> **This is why the first `npm install` in a project should always be done by one person, committed, and then everyone else pulls.** If two people each run `npm install` independently without a lockfile, they may get slightly different versions.

---

## The `node_modules/` folder

After install, `node_modules/` contains the actual JavaScript source code of every dependency. It is:

- **Gitignored** — always, universally, without exception
- **Reproducible** — `npm install` recreates it exactly from the lockfile
- **Large** — a basic Remotion project has ~400MB of node_modules. This is normal.
- **Flat (mostly)** — npm "hoists" sub-dependencies to the top level to avoid duplication

```
node_modules/
├── remotion/
├── react/
├── react-dom/
├── typescript/
├── @remotion/
│   └── cli/
└── ... (hundreds more)
```

### The npm cache

npm keeps a global cache of downloaded packages at:
- Linux/macOS: `~/.npm`
- Windows: `%AppData%\npm-cache`

When you run `npm install`, packages are first checked in this cache before hitting the network. This is why re-installing after deleting `node_modules/` is fast — it does not re-download anything.

```bash
# See cache location and stats
npm cache verify

# Clear the cache (rarely needed, but useful if you suspect corruption)
npm cache clean --force
```

---

## The 4-Step Workflow — In Full Detail

### Step 1: You add or update a dependency

```bash
# Install a new package and save it to package.json
npm install framer-motion --save-exact

# Install a dev dependency
npm install eslint --save-dev --save-exact
```

What happens internally:
1. npm resolves the package and all its sub-dependencies
2. Downloads everything into `node_modules/`
3. **Updates `package.json`** (adds the new entry)
4. **Updates `package-lock.json`** (records exact resolved versions)

### Step 2: You commit

```bash
git add package.json package-lock.json
git commit -m "Add framer-motion for animation experiments"
```

**Never** `git add node_modules/` — it is in `.gitignore` so `git add .` will skip it automatically.

### Step 3: Teammate pulls

```bash
git pull origin dev
```

They now have your updated `package.json` and `package-lock.json` but their `node_modules/` is outdated or missing the new package.

### Step 4: Teammate installs

```bash
npm install
```

Because `package-lock.json` exists, npm installs the **exact** same versions you had. Their `node_modules/` now matches yours perfectly.

> **Hidden detail:** `npm ci` is a stricter alternative to `npm install`. It:
> - Requires `package-lock.json` to exist (fails if missing)
> - Deletes `node_modules/` entirely and rebuilds from scratch
> - Never modifies `package.json` or `package-lock.json`
> - Is faster in clean environments (CI servers, fresh clones)
>
> **Best practice:** use `npm install` during development (it can update the lockfile when you add packages). Use `npm ci` in automated environments or when you just cloned a repo and want a guaranteed clean install.

---

## Updating Dependencies

Over time, packages release fixes and improvements. Updating is deliberate, not automatic:

```bash
# See which packages are outdated
npm outdated

# Update a single package to the latest version allowed by package.json ranges
npm update remotion

# Update a package beyond the range in package.json (careful — may have breaking changes)
npm install remotion@latest --save-exact
```

After any update, the lockfile changes → commit both `package.json` and `package-lock.json`.

> **Hidden risk:** Remotion requires all its packages (`remotion`, `@remotion/cli`, `@remotion/player`, etc.) to be on the **exact same version**. If you update one, update all of them together. The Remotion docs always give a command like `npx remotion upgrade` that handles this atomically.

---

## `.npmrc` — npm Configuration

You can configure npm behaviour per-project by creating a `.npmrc` file in the project root. Useful settings:

```ini
# Always save exact versions (no ^ or ~)
save-exact=true

# Use a specific registry (useful for private packages)
# registry=https://registry.npmjs.org/

# Disable funding messages
fund=false

# Disable update notifier
update-notifier=false
```

For our team, `save-exact=true` is the most useful setting — it ensures everyone who adds a new package installs exact versions consistently.

---

## Common Mistakes and What Actually Happened

### "It works on my machine"

**Cause:** One person has a different version of a package — either the lockfile was not committed, or someone ran `npm install packagename` and did not commit the updated lockfile.

**Fix:** Make sure `package-lock.json` is always committed after any `npm install`.

### `npm install` changed my lockfile even though I didn't add anything

**Cause:** Someone committed a `package.json` change without committing the corresponding lockfile update, or different npm versions resolve slightly differently.

**Fix:** Commit both files together, always. Consider switching to `npm ci` in this situation to get a clean install without lockfile modification.

### `node_modules` is showing up in `git status`

**Cause:** Either `.gitignore` does not have `node_modules/`, or the folder was already tracked before the `.gitignore` rule was added.

**Fix:**
```bash
git rm -r --cached node_modules/
git commit -m "Remove accidentally tracked node_modules"
```
The `--cached` flag removes it from Git tracking but leaves the actual folder on disk.

### Peer dependency warnings during install

```
npm warn peer react@">=18" from remotion
```

This means a package *expects* you to have React installed separately (not bundled with it). Usually harmless if you already have React in your `package.json`. In our project, we do — so these warnings can be ignored.

---

## Quick Reference

```bash
npm install                  # Install all deps from lockfile
npm ci                       # Clean install (stricter, for fresh clones)
npm install pkg --save-exact # Add a new dependency (exact version)
npm install pkg --save-dev   # Add a dev-only dependency
npm uninstall pkg            # Remove a dependency
npm outdated                 # See what can be updated
npm update pkg               # Update one package
npm cache verify             # Check/repair cache
npm ls                       # Tree of installed packages
npm ls remotion              # Check a specific package version
```
