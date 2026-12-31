import { useState } from 'react'

type Guest = { id: string; name: string }

export default function App() {
  return <GuestList />
}

function GuestList() {
  const [guests, setGuests] = useState<Guest[]>([
    { id: 'asha', name: 'Asha' },
    { id: 'rohan', name: 'Rohan' },
    { id: 'meera', name: 'Meera' },
  ])
  const [text, setText] = useState('')

  function handleAdd() {
    const newGuest = {
      id: crypto.randomUUID(),
      name: text,
    }
    setGuests((g) => [...g, newGuest])
    setText('')
  }

  let badge = 0

  return (
    <main>
      <h1>Guest list</h1>
      <div className="add">
        <input
          placeholder="Add a guest"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button onClick={handleAdd}>Add guest</button>
      </div>
      <ul>
        {guests.map((guest) => {
          badge = badge + 1
          return (
            <GuestCard
              key={guest.id}
              name={guest.name}
              badge={badge}
            />
          )
        })}
      </ul>
    </main>
  )
}

type CardProps = { name: string; badge: number }

function GuestCard({ name, badge }: CardProps) {
  return (
    <li>
      Badge {badge} · {name}
    </li>
  )
}
