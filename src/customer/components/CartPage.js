import React, { useMemo, useState } from 'react'
import { MenKurta } from '../data/MenFashion/MenKurta'
import { useNavigate } from 'react-router-dom'

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

const initialCart = MenKurta.slice(0, 3).map((product, index) => ({
  ...product,
  quantity: index + 1,
}))

const CartPage = () => {
  const [cartItems, setCartItems] = useState(initialCart)
  const navigate = useNavigate();
  const handleCheckOut=()=>{
    navigate("/checkout?step=2");
  } 

  const updateQuantity = (productId, newQuantity) => {
    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === productId
          ? { ...item, quantity: Math.max(1, newQuantity) }
          : item
      )
    )
  }

  const totals = useMemo(() => {
    const originalTotal = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    )
    const discountedTotal = cartItems.reduce(
      (sum, item) => sum + item.discountedPrice * item.quantity,
      0
    )
    const savings = originalTotal - discountedTotal

    return {
      originalTotal,
      discountedTotal,
      savings,
      itemCount: cartItems.reduce((sum, item) => sum + item.quantity, 0),
    }
  }, [cartItems])

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 text-gray-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-rose-500">
              Your Cart
            </p>
            <h1 className="mt-2 text-3xl font-bold">Shopping Bag</h1>
          </div>
          <div className="rounded-full bg-black px-4 py-2 text-sm font-medium text-white">
            {totals.itemCount} items
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.7fr_0.9fr]">
          <div className="space-y-4">
            {cartItems.map((item) => {
              const itemOriginal = item.price * item.quantity
              const itemDiscounted = item.discountedPrice * item.quantity
              const itemSavings = itemOriginal - itemDiscounted

              return (
                <div
                  key={item.id}
                  className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:flex-row"
                >
                  <div className="h-44 w-full overflow-hidden rounded-xl sm:w-40">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex w-full flex-col justify-between gap-4">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                            {item.brand}
                          </p>
                          <h2 className="text-lg font-semibold">{item.title}</h2>
                        </div>
                        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                          {item.discountPercent}% OFF
                        </span>
                      </div>

                      <p className="text-sm text-gray-600">Color: {item.color}</p>
                      <p className="text-sm text-gray-600">Size: {item.size[0].name}</p>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 text-xl text-gray-700 transition hover:bg-gray-100"
                        >
                          −
                        </button>
                        <div className="flex h-10 w-20 items-center justify-center rounded-full border border-gray-300 bg-gray-50 font-semibold">
                          {item.quantity}
                        </div>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 text-xl text-gray-700 transition hover:bg-gray-100"
                        >
                          +
                        </button>
                      </div>

                      <div className="text-right">
                        <div className="flex items-center gap-2 justify-end">
                          <span className="text-2xl font-bold text-gray-900">
                            {currencyFormatter.format(itemDiscounted)}
                          </span>
                          <span className="text-sm text-gray-500 line-through">
                            {currencyFormatter.format(itemOriginal)}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-emerald-600">
                          You saved {currencyFormatter.format(itemSavings)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <aside className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <h2 className="text-xl font-bold">Price Summary</h2>

            <div className="mt-5 space-y-3 border-b border-gray-200 pb-4">
              <div className="flex items-center justify-between text-sm text-gray-600">
                <span>Original Price</span>
                <span>{currencyFormatter.format(totals.originalTotal)}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-gray-600">
                <span>Discounted Price</span>
                <span>{currencyFormatter.format(totals.discountedTotal)}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-gray-600">
                <span>Total Savings</span>
                <span className="font-semibold text-emerald-600">
                  {currencyFormatter.format(totals.savings)}
                </span>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-gray-50 p-4">
              <p className="text-sm text-gray-500">You Pay</p>
              <p className="mt-1 text-3xl font-bold text-gray-900">
                {currencyFormatter.format(totals.discountedTotal)}
              </p>
              <p className="mt-2 text-sm text-emerald-600">
                Excellent choice! You saved {currencyFormatter.format(totals.savings)}
              </p>
            </div>

            <button onClick={()=>handleCheckOut()} className="mt-5 w-full rounded-xl bg-black px-4 py-3 text-sm font-semibold text-white transition hover:bg-gray-800">
              Proceed to Checkout
            </button>
          </aside>
        </div>
      </div>
    </div>
  )
}

export default CartPage
