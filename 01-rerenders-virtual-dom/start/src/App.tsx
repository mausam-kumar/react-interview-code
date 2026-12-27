import { useState } from 'react'

export default function App() {
  return <Playlist />
}

function Playlist() {
  const [likes, setLikes] = useState(0)
  return (
    <main>
      <h1>Road trip</h1>
      <button onClick={() => setLikes(likes + 1)}>
        Likes: {likes}
      </button>
      <SongList />
    </main>
  )
}

function SongList() {
  return (
    <ul>
      <Song title="Blue Sky" />
      <Song title="Long Road" />
      <Song title="Night Drive" />
    </ul>
  )
}

function Song({ title }: { title: string }) {
  return <li>{title}</li>
}
