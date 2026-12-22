# Prerequisites

This document explains the tools and concepts you need to be familiar with before working effectively with Remotion.

---

## 1. JavaScript (ES6+)

Remotion compositions are written in JavaScript/TypeScript. You do not need to be an expert, but you should understand:

- **Arrow functions**: `const greet = (name) => \`Hello, ${name}\``
- **Destructuring**: `const { width, height } = frame`
- **Spread operator**: `{ ...props, color: 'red' }`
- **Template literals**: `` `Frame: ${frame}` ``
- **Modules**: `import` and `export`
- **Promises and async/await** (for data fetching)

**Resource:** https://javascript.info/js (Chapters 1–6 are enough for now)

---

## 2. React

Remotion is built on top of React. Every "scene" in a Remotion video is a React component.

Key concepts:
- **Components** — Functions that return JSX (the HTML-like syntax in JS)
- **Props** — Data passed into a component
- **Hooks** — `useState`, `useEffect`, and Remotion's own `useCurrentFrame()`
- **JSX** — The syntax that looks like HTML inside JavaScript

```jsx
// A simple React component
function TitleCard({ title }) {
  return (
    <div style={{ color: 'white', fontSize: 48 }}>
      {title}
    </div>
  );
}
```

**Resource:** https://react.dev/learn (first 4 sections)

---

## 3. TypeScript Basics

Remotion projects use TypeScript by default. You do not need deep TypeScript knowledge — just enough to read type annotations and add types to your own code.

```typescript
// A typed props interface
interface TitleCardProps {
  title: string;
  subtitle?: string; // optional
  durationInFrames: number;
}

const TitleCard: React.FC<TitleCardProps> = ({ title, subtitle }) => {
  return <div>{title}</div>;
};
```

**Resource:** https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html

---

## 4. npm and package.json

All our projects have a `package.json` file that lists dependencies and scripts.

```bash
npm install          # install all dependencies listed in package.json
npm run dev          # run the development server (Remotion Studio)
npm run build        # compile TypeScript
npm run render       # render the video to a file
```

You do not need to memorize this — just know where to look.

---

## 5. Git Basics

```bash
git status                        # see what files changed
git add .                         # stage all changes
git commit -m "your message"      # save a snapshot
git push                          # upload to GitHub
git pull                          # download latest from GitHub
git checkout -b feature/my-work   # create and switch to a new branch
git checkout dev                  # switch back to dev branch
```

Read `CONTRIBUTING.md` for the team workflow.

---

## 6. HTML + CSS Basics

Remotion uses inline styles (JavaScript objects, not CSS files) to style components. If you know basic CSS, you will be fine.

```jsx
<div style={{
  backgroundColor: '#1a1a2e',
  width: 1920,
  height: 1080,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}}>
  Hello
</div>
```

Note: property names use camelCase in JSX (`backgroundColor` not `background-color`).
