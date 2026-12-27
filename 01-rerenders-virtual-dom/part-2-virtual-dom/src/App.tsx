import { useState } from 'react'

export default function App() {
  return <Playlist />
}

function Playlist() {
  console.log('Playlist rendered')
  return (
    <main>
      <h1>Road trip</h1>
      <LikeButton />
      <SongList />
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
      {title}
      <button onClick={() => setPlays(plays + 1)}>
        Plays: {plays}
      </button>
    </li>
  )
}
