# Why does my useEffect run in a loop? — code

Code for the video "Why Does My useEffect Run in a Loop? Dependencies, Stale Closures & Cleanup".

| Folder | What it is |
|---|---|
| `start/` | The starter code: a new Vite app where `ProductSearch` shows only a heading. Begin here and code along with the video. |
| `part-a-fixed-loop/` | The code at the end of "Why does my useEffect run in a loop?" (`[query]` as the dependency array, the options object inside the effect) |
| `part-b-query/` | The code at the end of "Can I just use an empty array?" (`[query]` again, after the stale-closure timer demo) |
| `part-c-cleanup/` | The code at the end of "Why does an effect need a cleanup?" (the `ignore` flag and the cleanup function) |
| `end/` | The finished code, at the end of "Do I even need an effect here?" (`visible` calculated during render) |

## How to run

1. Open one folder (for example `start/`) in your code editor.
2. Open a terminal in that folder.
3. Run `npm install`, then `npm run dev`.
4. Open the address that the terminal shows (usually http://localhost:5173).
5. Open the browser console to see the logs (Option + Command + J on Mac, Ctrl + Shift + J on Windows).

The code is in `src/App.tsx`, and Strict Mode is turned on in `src/main.tsx`. Run `npm run lint` to see the exhaustive-deps warning. You need Node.js 20 or newer.
