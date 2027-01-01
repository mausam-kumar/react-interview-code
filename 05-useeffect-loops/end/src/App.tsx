import { useEffect, useState } from 'react'

type Product = {
  id: string
  name: string
  inStock: boolean
}

const PRODUCTS: Product[] = [
  { id: 'p1', name: 'USB cable', inStock: true },
  { id: 'p2', name: 'Laptop', inStock: true },
  { id: 'p3', name: 'Laptop stand', inStock: false },
  { id: 'p4', name: 'Desk lamp', inStock: true },
  { id: 'p5', name: 'Keyboard', inStock: true },
  { id: 'p6', name: 'Lamp', inStock: false },
  { id: 'p7', name: 'Mouse', inStock: true },
  { id: 'p8', name: 'Wall charger', inStock: false },
]

type Options = { query: string; limit: number }

let requestCount = 0

function fetchProducts(options: Options) {
  requestCount = requestCount + 1
  const q = options.query.toLowerCase()
  console.log(`Request ${requestCount}: "${q}"`)
  const found = PRODUCTS.filter((p) =>
    p.name.toLowerCase().includes(q),
  )
  const result = found.slice(0, options.limit)
  const delay = q.length === 1 ? 1000 : 300
  return new Promise<Product[]>((resolve) => {
    setTimeout(() => resolve(result), delay)
  })
}

export default function App() {
  return <ProductSearch />
}

function ProductSearch() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Product[]>([])
  const [inStock, setInStock] = useState(false)

  useEffect(() => {
    let ignore = false
    const options = { query, limit: 5 }
    fetchProducts(options).then((data) => {
      if (!ignore) {
        setResults(data)
      }
    })
    return () => {
      ignore = true
    }
  }, [query])

  const visible = inStock
    ? results.filter((p) => p.inStock)
    : results

  return (
    <main>
      <h1>Product search</h1>
      <div className="search">
        <input
          placeholder="Search products"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <label>
          <input
            type="checkbox"
            checked={inStock}
            onChange={(e) =>
              setInStock(e.target.checked)
            }
          />
          In stock only
        </label>
      </div>
      <ul>
        {visible.map((p) => (
          <li key={p.id}>{p.name}</li>
        ))}
      </ul>
    </main>
  )
}
