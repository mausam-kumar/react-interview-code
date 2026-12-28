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
  const [selectedId, setSelectedId] = useState('rice')
  const selected =
    items.find((i) => i.id === selectedId) ?? items[0]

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
            onSelect={() => setSelectedId(item.id)}
          />
        ))}
      </ul>
      <ShopPanel key={selected.id} item={selected} />
    </main>
  )
}

type ItemProps = { item: Food; onSelect: () => void }

function Item({ item, onSelect }: ItemProps) {
  const [amount, setAmount] = useState('')
  return (
    <li>
      <button onClick={onSelect}>{item.name}</button>
      <input
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
    </li>
  )
}

function ShopPanel({ item }: { item: Food }) {
  const [where, setWhere] = useState('')
  return (
    <section>
      <span>Where to buy {item.name}?</span>
      <input
        value={where}
        onChange={(e) => setWhere(e.target.value)}
      />
    </section>
  )
}
