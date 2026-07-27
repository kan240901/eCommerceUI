import React, { useMemo, useState } from 'react'

const order = {
  id: 'ORD-1024',
  status: 'On the way',
  date: '15 Jul 2026',
  total: 2098,
  items: [
    {
      name: 'Majestic Man Printed Cotton Kurta',
      image: 'https://picsum.photos/seed/kurta1/600/800',
      quantity: 1,
      price: 1099,
    },
    {
      name: 'Manyavar Solid Cotton Kurta',
      image: 'https://picsum.photos/seed/kurta2/600/800',
      quantity: 1,
      price: 999,
    },
  ],
  deliveryAddress: 'House No. 24, Sector 12, Green Park, New Delhi - 110016',
  phoneNumber: '+91 98765 43210',
  timeline: [
    { label: 'Placed', done: true },
    { label: 'Confirmed', done: true },
    { label: 'Shipped', done: true },
    { label: 'Out for Delivery', done: true },
    { label: 'Delivered', done: false },
  ],
}

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

const OrderDetail = () => {
  const [isCancelled, setIsCancelled] = useState(false)
  const [showReview, setShowReview] = useState(false)

  const totals = useMemo(() => {
    const subtotal = order.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const deliveryFee = subtotal > 0 ? 0 : 0
    const total = subtotal + deliveryFee

    return { subtotal, deliveryFee, total }
  }, [])

  const timelineSteps = isCancelled
    ? ['Placed', 'Confirmed', 'Cancelled']
    : order.timeline.map((step) => step.label)

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 text-gray-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl rounded-3xl bg-white p-6 shadow-sm md:p-8">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-rose-500">
              Order Details
            </p>
            <h1 className="mt-2 text-3xl font-bold">{order.id}</h1>
            <p className="mt-1 text-sm text-gray-500">Placed on {order.date}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setShowReview((prev) => !prev)}
              className="rounded-xl bg-black px-4 py-2 text-sm font-semibold text-white"
            >
              Rate & Review
            </button>
            <button
              type="button"
              onClick={() => setIsCancelled(true)}
              disabled={isCancelled}
              className="rounded-xl border border-rose-300 px-4 py-2 text-sm font-semibold text-rose-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Cancel Order
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <section className="rounded-2xl border border-gray-200 p-5">
              <h2 className="text-xl font-bold">Order Tracking</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-5">
                {timelineSteps.map((step, index) => {
                  const isActive = !isCancelled && index === timelineSteps.length - 1
                  const isDone = isCancelled
                    ? index < timelineSteps.length - 1
                    : order.timeline.find((item) => item.label === step)?.done ?? false

                  return (
                    <div key={step} className="rounded-xl bg-gray-50 p-3 text-center">
                      <div
                        className={`mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold ${
                          isDone || isCancelled
                            ? 'bg-emerald-500 text-white'
                            : isActive
                              ? 'bg-black text-white'
                              : 'bg-gray-200 text-gray-600'
                        }`}
                      >
                        {index + 1}
                      </div>
                      <p className="text-sm font-semibold">{step}</p>
                    </div>
                  )
                })}
              </div>
            </section>

            <section className="rounded-2xl border border-gray-200 p-5">
              <h2 className="text-xl font-bold">Products</h2>
              <div className="mt-4 space-y-3">
                {order.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center gap-4 rounded-xl bg-gray-50 p-3"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-20 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-bold">{currencyFormatter.format(item.price * item.quantity)}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-6">
            <section className="rounded-2xl border border-gray-200 p-5">
              <h2 className="text-xl font-bold">Delivery Information</h2>
              <div className="mt-4 space-y-3 text-sm text-gray-700">
                <div>
                  <p className="font-semibold text-gray-900">Delivery Address</p>
                  <p className="mt-1">{order.deliveryAddress}</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Phone Number</p>
                  <p className="mt-1">{order.phoneNumber}</p>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
              <h2 className="text-xl font-bold">Payment Summary</h2>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>{currencyFormatter.format(totals.subtotal)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery</span>
                  <span>{currencyFormatter.format(totals.deliveryFee)}</span>
                </div>
                <div className="flex justify-between text-base font-bold text-gray-900">
                  <span>Total</span>
                  <span>{currencyFormatter.format(totals.total)}</span>
                </div>
              </div>
            </section>

            {showReview && (
              <section className="rounded-2xl border border-gray-200 p-5">
                <h2 className="text-xl font-bold">Rate & Review</h2>
                <div className="mt-4 rounded-xl bg-yellow-50 p-4 text-sm text-yellow-800">
                  Your feedback helps us improve the shopping experience.
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderDetail
