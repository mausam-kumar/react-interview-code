import { useState } from 'react'

export default function App() {
  return <Playlist />
}

function Playlist() {
  console.log('Playlist rendered')
  const [big, setBig] = useState(false)
  return (
    <main>
      <h1>Road trip</h1>
      <LikeButton />
      <label>
        <input
          type="checkbox"
          checked={big}
          onChange={(e) => setBig(e.target.checked)}
        />
        Big text
      </label>
      <div style={{ fontSize: big ? 30 : 20 }}>
        <SongList />
      </div>
    </main>
  )
}

function LikeButton() {
  console.log('LikeButton rendered')
  const [likes, setLikes] = useState(0)
  return (
    <button onClick={() => setLikes(likes + 1)}>
      Likes: {likes}
    </button>
  )
}

function SongList() {
  console.log('SongList rendered')
  return (
    <ul>
      <Song title="Blue Sky" />
      <Song title="Long Road" />
      <Song title="Night Drive" />
    </ul>
  )
}

function Song({ title }: { title: string }) {
  console.log('Song rendered:', title)
  const [plays, setPlays] = useState(0)
  return (
    <li>
      {title} <input placeholder="Note" />
      <button onClick={() => setPlays(plays + 1)}>
        Plays: {plays}
      </button>
    </li>
  )
}
