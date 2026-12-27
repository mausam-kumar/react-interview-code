import { useState } from 'react'

export default function App() {
  return <TeaShop />
}

function TeaShop() {
  const [cups, setCups] = useState(0)
  console.log('TeaShop rendered')

  return (
    <main>
      <h1>Tea shop</h1>
      <p>Cups: {cups}</p>
      <button onClick={() => setCups(cups + 1)}>
        Add cup
      </button>
      <button onClick={() => setCups(0)}>Reset</button>
    </main>
  )
}
