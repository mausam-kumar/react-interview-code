import { useState } from 'react'

export default function App() {
  return <TeaShop />
}

function TeaShop() {
  const [cups, setCups] = useState(0)
  console.log('TeaShop rendered')

  function handleAdd() {
    const next = cups + 1
    setCups(next)
    console.log('next is', next)
  }

  return (
    <main>
      <h1>Tea shop</h1>
      <p>Cups: {cups}</p>
      <button onClick={handleAdd}>
        Add cup
      </button>
      <button onClick={() => setCups(0)}>Reset</button>
    </main>
  )
}
