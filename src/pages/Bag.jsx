import React, { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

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

function Bag() {
  const navigate = useNavigate()
  const [bagItems, setBagItems] = useState(() => readLS('bagMen', []))

  const total = useMemo(() => {
    return (bagItems || []).reduce((sum, item) => sum + Number(item.price || 0), 0)
  }, [bagItems])

  const remove = (id) => {
    const next = (bagItems || []).filter((x) => x.id !== id)
    setBagItems(next)
    writeLS('bagMen', next)
  }

  return (
    <div className="container mt-4">
      <h3 className="fw-bold mb-3">Bag</h3>

      {(!bagItems || bagItems.length === 0) ? (
        <div className="text-secondary">Your bag is empty.</div>
      ) : (
        <>
          <div className="row g-4">
            {bagItems.map((p) => (
              <div key={p.id} className="col-12 col-sm-6 col-lg-4">
                <div className="card h-100">
                  <img src={p.image} className="card-img-top" alt={p.name} />
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{p.name}</h5>
                    <div className="fw-bold">Rs. {p.price}</div>

                    <div className="mt-auto d-flex gap-2 pt-3">
                      <button className="btn btn-outline-danger flex-fill" onClick={() => remove(p.id)}>
                        Remove
                      </button>
                      <button
                        className="btn btn-primary flex-fill"
                        onClick={() => {
                          writeLS('selectedPaymentItem', p)
                          navigate('/payment')
                        }}
                      >
                        Checkout
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="d-flex justify-content-end mt-4">
            <div className="text-end">
              <div className="text-secondary">Total</div>
              <div className="h4 fw-bold">Rs. {total}</div>
              <button
                className="btn btn-success mt-2"
                onClick={() => {
                  const first = bagItems[0]
                  writeLS('selectedPaymentItem', first)
                  navigate('/payment')
                }}
              >
                Go to Payment
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default Bag

