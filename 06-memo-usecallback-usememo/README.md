# useMemo vs useCallback vs React.memo — code

Code for the video "useMemo vs useCallback vs React.memo: Stop Unnecessary Re-renders in React".

| Folder | What it is |
|---|---|
| `start/` | The starter code: a new Vite app where `TaskBoard` shows only a heading. Begin here and code along with the video. |
| `part-a-memo/` | The code at the end of "How React.memo skips a render" (`TaskList` is slow on purpose, measured with `<Profiler>`, and wrapped in `memo`) |
| `part-b-usememo/` | The code at the end of "useCallback, stale closures and useMemo" (`handleDelete` in `useCallback`, the sorted list in `useMemo`) |
| `part-c-state-down/` | The code at the end of "Do we always need them?" (the text state moved down into `NewTask`, `memo` removed from `TaskList`) |
| `end/` | The finished code, after "Cleaning up" (no slow code, no logs, no `Profiler`, Strict Mode back on) |

## How to run

1. Open one folder (for example `start/`) in your code editor.
2. Open a terminal in that folder.
3. Run `npm install`, then `npm run dev`.
4. Open the address that the terminal shows (usually http://localhost:5173).
5. Open the browser console to see the logs (Option + Command + J on Mac, Ctrl + Shift + J on Windows).

The code is in `src/App.tsx`. In the middle folders, Strict Mode is turned off in `src/main.tsx` so that each render is logged one time; `start/` and `end/` have it on. Run `npm run lint` to see the exhaustive-deps check. You need Node.js 20 or newer.
