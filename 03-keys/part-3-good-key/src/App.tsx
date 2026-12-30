import { useState } from 'react'

type Food = { id: string; name: string }

export default function App() {
  return <ShoppingList />
}

function ShoppingList() {
  const [items, setItems] = useState<Food[]>([
    { id: 'rice', name: 'Rice' },
    { id: 'apples', name: 'Apples' },
    { id: 'bread', name: 'Bread' },
  ])
  const [text, setText] = useState('')

  function handleAdd() {
    const item = { id: crypto.randomUUID(), name: text }
    setItems([item, ...items])
  }

  return (
    <main>
      <h1>Shopping list</h1>
      <div className="add">
        <input
          placeholder="Add an item"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button onClick={handleAdd}>Add to top</button>
      </div>
      <ul>
        {items.map((item) => (
          <Item
            key={item.id}
            item={item}
          />
        ))}
      </ul>
    </main>
  )
}

type ItemProps = { item: Food }

function Item({ item }: ItemProps) {
  const [amount, setAmount] = useState('')
  return (
    <li>
      <span>{item.name}</span>
      <input
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
    </li>
  )
}
