# Why React needs keys — code

Code for the video "Why React Needs Keys & Why Not Use Index as Key (React Interview Questions)".

| Folder | What it is |
|---|---|
| `start/` | The starter code: a new Vite app that shows only the heading. Begin here and code along with the video. |
| `part-1-row-state/` | The code at the end of "Why does React need keys?" (each row has its own amount state, no keys yet) |
| `part-2-id-key/` | The code at the end of "Why not use the index as a key?" (`key={item.id}`) |
| `part-3-good-key/` | The code at the end of "What makes a good key?" (back to `key={item.id}`, after trying `Math.random()` and `item.name`) |
| `end/` | The finished code, at the end of "How do you reset state with a key?" |

## How to run

1. Open one folder (for example `start/`) in your code editor.
2. Open a terminal in that folder.
3. Run `npm install`, then `npm run dev`.
4. Open the address that the terminal shows (usually http://localhost:5173).

The code is in `src/App.tsx`. You need Node.js 20 or newer.
