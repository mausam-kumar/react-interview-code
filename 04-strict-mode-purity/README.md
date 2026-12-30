# Why does my component render twice? — code

Code for the video "Why Does My React Component Render Twice? Strict Mode & Pure Components Explained".

| Folder | What it is |
|---|---|
| `start/` | The starter code: a new Vite app where `GuestList` shows only a heading. Begin here and code along with the video. |
| `part-1-log/` | The code at the end of "Why does my component render twice?" (a `console.log` in `GuestList` and the Add box input) |
| `part-2-badge-bug/` | The code at the end of "What bug can the second call find?" (the impure badge counter, with Strict Mode on) |
| `part-3-pure/` | The code at the end of "How do we make the card pure?" (a local `badge` variable, passed as a prop) |
| `end/` | The finished code, at the end of "Where do side effects go?" (a pure updater) |

## How to run

1. Open one folder (for example `start/`) in your code editor.
2. Open a terminal in that folder.
3. Run `npm install`, then `npm run dev`.
4. Open the address that the terminal shows (usually http://localhost:5173).

The code is in `src/App.tsx`, and Strict Mode is turned on in `src/main.tsx`. You need Node.js 20 or newer.
