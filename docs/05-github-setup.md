# Setting Up the GitHub Repository

This document walks through every step of getting the local repository onto GitHub and sharing it with the team — including the settings and hidden details that most tutorials skip.

---

## Step 1 — Create the Repository on GitHub

1. Go to [github.com](https://github.com) and sign in.
2. Click the **+** icon (top right) → **New repository**.
3. Fill in the form:

   | Field | Value |
   |---|---|
   | **Repository name** | `pvs` (or any name you agree on as a team) |
   | **Description** | "Exploration of programmatic video generation with Remotion" |
   | **Visibility** | **Private** ← critical, do not miss this |
   | **Initialize with README** | ❌ Leave **unchecked** — we already have one locally |
   | **Add .gitignore** | ❌ Leave **unchecked** — we already have one |
   | **Choose a license** | Leave as None for now |

4. Click **Create repository**.

> **Why leave it empty?** If you let GitHub create a README or .gitignore, your local repo and the remote repo will have different histories and `git push` will be rejected. Always create an empty remote when you already have local commits.

---

## Step 2 — HTTPS vs SSH (choose one, understand the difference)

Before you can push, Git needs to know how to authenticate with GitHub. There are two ways:

### Option A: HTTPS (simpler to set up)

URLs look like: `https://github.com/username/pvs.git`

You authenticate with a **Personal Access Token (PAT)** — GitHub no longer accepts your account password.

**Create a PAT:**
1. GitHub → top-right avatar → **Settings**
2. Left sidebar → **Developer settings** → **Personal access tokens** → **Tokens (classic)**
3. **Generate new token (classic)**
4. Set expiration (90 days is reasonable)
5. Check the **`repo`** scope (full control of private repositories)
6. Copy the token — **you will not see it again**

When Git asks for your password during push, paste the token.

**Save credentials so you are not asked every time:**
```bash
# Linux/macOS — store in OS keychain
git config --global credential.helper store   # saves to ~/.git-credentials (plain text)
# or better:
git config --global credential.helper cache   # keeps in memory for 15 minutes
# or on macOS:
git config --global credential.helper osxkeychain
```

On Windows, Git Credential Manager is installed automatically with Git for Windows and handles this transparently.

### Option B: SSH (more secure, no tokens to manage)

URLs look like: `git@github.com:username/pvs.git`

You authenticate with a cryptographic key pair. Set it up once per machine and never think about it again.

**Generate an SSH key (if you don't have one):**
```bash
# Check if you already have one
ls ~/.ssh/id_ed25519.pub

# If not, generate one (Ed25519 is the modern recommended algorithm)
ssh-keygen -t ed25519 -C "your_email@example.com"
# Press Enter to accept the default location (~/.ssh/id_ed25519)
# Set a passphrase (optional but recommended)
```

**Add the public key to GitHub:**
```bash
# Print your public key
cat ~/.ssh/id_ed25519.pub
```
Copy the output. Then:
1. GitHub → **Settings** → **SSH and GPG keys** → **New SSH key**
2. Title: something descriptive like "My Laptop 2026"
3. Paste the key → **Add SSH key**

**Test it:**
```bash
ssh -T git@github.com
# Should print: Hi username! You've successfully authenticated...
```

> **Which should our team use?** SSH is cleaner long-term. But for beginners, HTTPS with a PAT is faster to get started. Pick one and be consistent — mixing them causes confusion.

---

## Step 3 — Connect Local Repo to GitHub and Push

After creating the empty repo, GitHub shows you a set of commands. Use these:

### If using HTTPS:
```bash
git remote add origin https://github.com/YOUR_USERNAME/pvs.git
git push -u origin main
git push origin dev
```

### If using SSH:
```bash
git remote add origin git@github.com:YOUR_USERNAME/pvs.git
git push -u origin main
git push origin dev
```

### What each part means

```
git remote add origin https://github.com/...
│   │      │   │
│   │      │   └── The URL of the remote repository
│   │      └────── The name we give this remote ("origin" is the convention)
│   └───────────── Subcommand: add a new remote
└───────────────── The git command
```

```
git push -u origin main
│         │  │      │
│         │  │      └── The local branch to push
│         │  └───────── The remote to push to
│         └──────────── Set this as the "upstream" (tracking) branch
└────────────────────── Push local commits to the remote
```

The `-u` flag (short for `--set-upstream`) is only needed the **first time** you push a branch. After that, `git push` alone is enough because Git remembers where that branch goes.

### Verify the remote was added correctly:
```bash
git remote -v
# Should show:
# origin  https://github.com/YOUR_USERNAME/pvs.git (fetch)
# origin  https://github.com/YOUR_USERNAME/pvs.git (push)
```

---

## Step 4 — Add Teammates as Collaborators

1. Go to your repository on GitHub.
2. **Settings** tab → **Collaborators** (left sidebar, under "Access").
3. Click **Add people** → search by GitHub username or email.
4. Set their role to **Write** (they can push branches and open PRs, but cannot change repo settings).

> **Role breakdown for private repos:**
>
> | Role | Can do |
> |---|---|
> | Read | Clone and pull only |
> | Triage | Read + manage issues/PRs |
> | **Write** | Read + push branches, open/merge PRs ← right choice for teammates |
> | Maintain | Write + manage some settings |
> | Admin | Everything including deleting the repo ← only you |

Each teammate gets an email invitation. They must accept it before they can clone the private repo.

---

## Step 5 — Protect the `main` Branch (Recommended)

This prevents anyone from accidentally pushing directly to `main`, bypassing review.

1. Repository → **Settings** → **Branches** → **Add branch ruleset** (or "Add branch protection rule" in older UI).
2. Branch name pattern: `main`
3. Enable:
   - ✅ **Require a pull request before merging**
   - ✅ **Require approvals** → set to **1**
   - ✅ **Do not allow bypassing the above settings** (uncheck "Allow administrators to bypass" if shown)
4. Click **Save changes**.

> Now even you cannot push directly to `main`. All changes must go through a PR reviewed by at least one teammate. This is the same pattern used by professional teams.

Optionally, add the same protection to `dev` (with 1 approval required) to keep the integration branch clean too.

---

## Step 6 — What Teammates Do (Their Side)

Once they accept the invite:

```bash
# Clone the repo (use HTTPS or SSH depending on what you all agreed on)
git clone https://github.com/YOUR_USERNAME/pvs.git
cd pvs

# Switch to dev (the working branch)
git checkout dev

# Read the setup guide
cat SETUP.md
# or open it in VS Code:
code SETUP.md
```

Then they follow `SETUP.md` from Step 2 onward (nvm/fnm, Node 20, etc.).

---

## Step 7 — Run the Remotion Project

```bash
cd projects/01-hello-remotion

# Install dependencies (first time only, or after pulling lockfile changes)
npm install

# Start Remotion Studio
npm run dev
```

`npm run dev` runs the `"dev"` script from `package.json`, which is `remotion studio`. Remotion starts a local web server and opens your browser at `http://localhost:3000`.

> **What is actually happening during `npm run dev`?**
> 1. Remotion starts a Vite-based dev server
> 2. It compiles your TypeScript files in memory (no `dist/` folder created)
> 3. It opens Chromium-based headless rendering pipeline in the background
> 4. The browser UI lets you scrub through frames in real time
> 5. Every time you save a `.tsx` file, it hot-reloads instantly — no page refresh needed

> **Port conflict?** If port 3000 is in use (another app is running there), Remotion will automatically try 3001, 3002, etc. It will print the actual URL in the terminal.

---

## Ongoing Team Workflow

Once the repo is on GitHub, the daily workflow is:

```bash
# Start of day — get latest changes
git checkout dev
git pull origin dev

# Create your branch
git checkout -b explore/spring-animations

# ... make changes, save files ...

# Stage and commit
git add .
git commit -m "Experiment with spring damping values"

# Push your branch to GitHub
git push -u origin explore/spring-animations

# Open a Pull Request on GitHub: your branch → dev
# Ask a teammate to review → merge → done
```

---

## Useful GitHub Settings to Know About

| Setting | Location | What it does |
|---|---|---|
| **Collaborators** | Settings → Collaborators | Add/remove team access |
| **Branch protection** | Settings → Branches | Enforce PR reviews on main/dev |
| **Default branch** | Settings → General → Default branch | Set which branch GitHub shows first (should be `main`) |
| **Issues** | Settings → General → Features | Enables the Issues tab — good for tracking tasks |
| **Wikis** | Settings → General → Features | Can disable if you are using `docs/` in the repo instead |
| **Notifications** | Your avatar → Settings → Notifications | Control when GitHub emails you |
| **Visibility** | Settings → Danger Zone → Change visibility | If you ever want to make it public later |
