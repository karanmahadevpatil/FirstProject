import React, { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const products = [
  {
    id: 'm1',
    name: 'HRX Tshirt',
    brand: 'HRX',
    category: 'Tshirts',
    price: 549,
    discountLabel: '10% and above',
    image: '/images/car1.jpg',
  },
  {
    id: 'm2',
    name: 'Roadster Shirt',
    brand: 'Roadster',
    category: 'Shirts',
    price: 799,
    discountLabel: '20% and above',
    image: '/images/car2.jpg',
  },
  {
    id: 'm3',
    name: 'Roadster Trousers',
    brand: 'Roadster',
    category: 'Trousers',
    price: 899,
    discountLabel: '10% and above',
    image: '/images/car4.jpg',
  },
  {
    id: 'm4',
    name: 'HRX Trousers',
    brand: 'HRX',
    category: 'Trousers',
    price: 649,
    discountLabel: '20% and above',
    image: '/images/My.png',
  },
]

function readLS(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

function writeLS(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

function WishlistCard({ product, onRemove, onBuy }) {
  return (
    <div className="col-12 col-sm-6 col-lg-4">
      <div className="card h-100">
        <img src={product.image} className="card-img-top" alt={product.name} />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{product.name}</h5>
          <div className="fw-bold">Rs. {product.price}</div>
          <div className="text-success mt-1">{product.discountLabel}</div>

          <div className="mt-auto d-flex gap-2 pt-3">
            <button className="btn btn-outline-danger flex-fill" onClick={() => onRemove(product.id)}>
              Remove
            </button>
            <button className="btn btn-primary flex-fill" onClick={() => onBuy(product)}>
              Buy
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function Wishlist() {
  const navigate = useNavigate()
  const [wishlistIds, setWishlistIds] = useState(() => readLS('wishlistMen', []))

  const wishlistProducts = useMemo(() => {
    const set = new Set(wishlistIds)
    return products.filter((p) => set.has(p.id))
  }, [wishlistIds])

  const remove = (id) => {
    const next = wishlistIds.filter((x) => x !== id)
    setWishlistIds(next)
    writeLS('wishlistMen', next)
  }

  const buy = (product) => {
    writeLS('selectedPaymentItem', product)
    const currentBag = readLS('bagMen', [])
    if (!currentBag.find((x) => x.id === product.id)) {
      writeLS('bagMen', [...currentBag, product])
    }
    navigate('/payment')
  }

  return (
    <div className="container mt-4">
      <h3 className="fw-bold mb-3">Wishlist</h3>

      {wishlistProducts.length === 0 ? (
        <div className="text-secondary">No items in wishlist.</div>
      ) : (
        <div className="row g-4">
          {wishlistProducts.map((p) => (
            <WishlistCard key={p.id} product={p} onRemove={remove} onBuy={buy} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Wishlist
