import { useState } from 'react'

type Guest = { id: string; name: string }

export default function App() {
  return <GuestList />
}

function GuestList() {
  const [guests] = useState<Guest[]>([
    { id: 'asha', name: 'Asha' },
    { id: 'rohan', name: 'Rohan' },
    { id: 'meera', name: 'Meera' },
  ])
  const [text, setText] = useState('')

  return (
    <main>
      <h1>Guest list</h1>
      <div className="add">
        <input
          placeholder="Add a guest"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>
      <ul>
        {guests.map((guest) => (
          <GuestCard key={guest.id} name={guest.name} />
        ))}
      </ul>
    </main>
  )
}

let badgeCount = 0

function GuestCard({ name }: { name: string }) {
  badgeCount = badgeCount + 1
  return (
    <li>
      Badge {badgeCount} · {name}
    </li>
  )
}
