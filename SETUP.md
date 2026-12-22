# Setup Guide

This guide will get your machine ready to work on this project. Follow every step carefully. If something does not work, check the [Troubleshooting](#troubleshooting) section at the bottom before asking a teammate.

---

## Step 0 — What you need to know first

This project uses:

- **Node.js** (JavaScript runtime) — version **20** specifically
- **npm** (comes with Node.js) — for managing packages
- **Git** — for version control
- **A code editor** — [VS Code](https://code.visualstudio.com/) is strongly recommended

We pin the Node.js version using a file called `.nvmrc`. This is the single most important thing that prevents "it works on my machine but not yours" problems. **Do not skip the Node version setup.**

---

## Step 1 — Install Git

### Windows
Download and install from: https://git-scm.com/download/win  
During installation, choose **"Git from the command line and also from 3rd-party software"** when asked.

### macOS
Run in Terminal:
```bash
xcode-select --install
```
Or install via [Homebrew](https://brew.sh/): `brew install git`

### Linux (Debian/Ubuntu)
```bash
sudo apt update && sudo apt install git -y
```

Verify:
```bash
git --version
```

---

## Step 2 — Install Node.js version manager

We use a **Node version manager** so everyone on the team uses the exact same Node.js version. Choose based on your OS:

### Windows → use `fnm` (Fast Node Manager)

1. Open PowerShell **as Administrator** and run:
   ```powershell
   winget install Schniz.fnm
   ```
2. Close and reopen PowerShell (regular, not Admin).
3. Add fnm to your shell profile. Run:
   ```powershell
   fnm env --use-on-cd | Out-String | Invoke-Expression
   ```
   To make this permanent, add the above line to your PowerShell profile file (`$PROFILE`). You can open it with `notepad $PROFILE`.

### macOS → use `nvm`

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
```
Then close and reopen your terminal. Verify with:
```bash
nvm --version
```

### Linux → use `nvm`

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
```
Then close and reopen your terminal. Verify with:
```bash
nvm --version
```

---

## Step 3 — Install the correct Node.js version

The repository contains a `.nvmrc` file that specifies Node.js version `20`. Once you are inside the project folder, the version manager can read this file automatically.

### Using nvm (macOS / Linux)
```bash
nvm install   # reads .nvmrc and installs Node 20
nvm use       # switches to Node 20
```

### Using fnm (Windows)
```powershell
fnm install   # reads .nvmrc
fnm use       # switches to Node 20
```

Verify you have the right version:
```bash
node --version   # should print v20.x.x
npm --version    # should print 10.x.x or similar
```

> **Important:** Every time you open a new terminal for this project, run `nvm use` (or `fnm use` on Windows) while inside the project folder to activate Node 20.

---

## Step 4 — Clone the repository

```bash
git clone https://github.com/<org-or-username>/pvs.git
cd pvs
```

Replace `<org-or-username>` with the actual GitHub username or organization where the repo lives.

---

## Step 5 — Install VS Code Extensions (recommended)

Open VS Code, go to the Extensions panel (`Ctrl+Shift+X` / `Cmd+Shift+X`), and install:

| Extension | Why |
|---|---|
| **ESLint** | Code quality checks |
| **Prettier** | Auto-formatting |
| **Tailwind CSS IntelliSense** | If we use Tailwind with Remotion |
| **GitLens** | Better Git integration |

---

## Step 6 — Verify Remotion works

Navigate to the first project:
```bash
cd projects/01-hello-remotion
npm install
npm run dev
```

A browser tab should open at `http://localhost:3000` with the Remotion Studio. If you can see the preview player, your setup is complete.

> **Why does `npm install` download so many files?**  
> It fills a `node_modules/` folder with all the project's dependencies. This folder is listed in `.gitignore` and is **never stored in Git** — it can be hundreds of MB and has no place in version control. Instead, the `package-lock.json` file is committed. It records the exact version of every package, so when you run `npm install` you get an identical result to everyone else on the team. If you ever delete `node_modules/` by accident, just run `npm install` again.

---

## Troubleshooting

### `node: command not found` or wrong Node version
Make sure you ran `nvm use` (or `fnm use`) in the project root after opening a new terminal.

### `npm install` fails with permission errors on Linux/macOS
Never use `sudo npm install`. Instead, fix npm's permissions:
```bash
mkdir -p ~/.npm-global
npm config set prefix '~/.npm-global'
export PATH=~/.npm-global/bin:$PATH
```
Add the `export PATH` line to your `~/.bashrc` or `~/.zshrc` and restart the terminal.

### `npm install` fails on Windows with long path errors
Enable long paths in Windows:
```powershell
# Run as Administrator
New-ItemProperty -Path "HKLM:\SYSTEM\CurrentControlSet\Control\FileSystem" -Name "LongPathsEnabled" -Value 1 -PropertyType DWORD -Force
```

### Remotion Studio shows a blank screen
Make sure you have a modern browser (Chrome or Firefox). Safari has known issues with Remotion's preview.

### `ffmpeg` not found error during rendering
Remotion bundles its own ffmpeg, but on some Linux systems you may need:
```bash
sudo apt install ffmpeg -y
```

### Nothing works and I have tried everything
1. Delete `node_modules` and `package-lock.json` inside the project folder.
2. Run `npm install` again.
3. If it still fails, open an issue in the repository with the exact error message.
