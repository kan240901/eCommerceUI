import React, { useMemo, useState } from 'react'

const orderItems = [
  {
    id: 1,
    name: 'Majestic Man Printed Cotton Kurta',
    quantity: 1,
    price: 599,
    originalPrice: 1499,
  },
  {
    id: 2,
    name: 'Manyavar Solid Cotton Kurta',
    quantity: 2,
    price: 899,
    originalPrice: 1999,
  },
]

const steps = ['Information', 'Order Summary', 'Payment']

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

const CheckOut = () => {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    pincode: '',
    city: '',
    state: '',
  })

  const totals = useMemo(() => {
    const originalTotal = orderItems.reduce(
      (sum, item) => sum + item.originalPrice * item.quantity,
      0
    )
    const discountedTotal = orderItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    )
    const savings = originalTotal - discountedTotal

    return {
      originalTotal,
      discountedTotal,
      savings,
    }
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const nextStep = () => setCurrentStep((step) => Math.min(step + 1, steps.length - 1))
  const previousStep = () => setCurrentStep((step) => Math.max(step - 1, 0))

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 text-gray-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl rounded-3xl bg-white p-6 shadow-sm md:p-8">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-rose-500">
            Checkout
          </p>
          <h1 className="mt-2 text-3xl font-bold">Complete your order</h1>
        </div>

        <div className="mb-8 grid gap-3 md:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step}
              className={`rounded-xl border px-4 py-3 text-sm font-semibold ${
                currentStep === index
                  ? 'border-black bg-black text-white'
                  : 'border-gray-200 bg-gray-50 text-gray-700'
              }`}
            >
              {index + 1}. {step}
            </div>
          ))}
        </div>

        {currentStep === 0 && (
          <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
            <div className="rounded-2xl border border-gray-200 p-5">
              <h2 className="text-xl font-bold">Delivery Information</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
                  Full Name
                  <input
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-black"
                    placeholder="Enter your name"
                  />
                </label>
                <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
                  Phone Number
                  <input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-black"
                    placeholder="Enter contact number"
                  />
                </label>
                <label className="flex flex-col gap-1 text-sm font-medium text-gray-700 sm:col-span-2">
                  Email Address
                  <input
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-black"
                    placeholder="Enter email"
                  />
                </label>
                <label className="flex flex-col gap-1 text-sm font-medium text-gray-700 sm:col-span-2">
                  Address
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    rows="3"
                    className="rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-black"
                    placeholder="House no, street, landmark"
                  />
                </label>
                <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
                  Pincode
                  <input
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    className="rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-black"
                    placeholder="Enter pincode"
                  />
                </label>
                <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
                  City
                  <input
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className="rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-black"
                    placeholder="Enter city"
                  />
                </label>
                <label className="flex flex-col gap-1 text-sm font-medium text-gray-700 sm:col-span-2">
                  State
                  <input
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    className="rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-black"
                    placeholder="Enter state"
                  />
                </label>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
              <h3 className="text-lg font-bold">Order Summary</h3>
              <div className="mt-4 space-y-3">
                {orderItems.map((item) => (
                  <div key={item.id} className="rounded-lg bg-white p-3">
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                    <p className="text-sm text-gray-600">
                      {currencyFormatter.format(item.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {currentStep === 1 && (
          <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
            <div className="rounded-2xl border border-gray-200 p-5">
              <h2 className="text-xl font-bold">Order Summary</h2>
              <div className="mt-4 space-y-3">
                {orderItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between rounded-lg bg-gray-50 p-3"
                  >
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">
                        {currencyFormatter.format(item.price * item.quantity)}
                      </p>
                      <p className="text-xs text-gray-500 line-through">
                        {currencyFormatter.format(item.originalPrice * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
              <h3 className="text-lg font-bold">Price Breakdown</h3>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Original Price</span>
                  <span>{currencyFormatter.format(totals.originalTotal)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Discounted Price</span>
                  <span>{currencyFormatter.format(totals.discountedTotal)}</span>
                </div>
                <div className="flex justify-between text-emerald-600">
                  <span>You Saved</span>
                  <span>{currencyFormatter.format(totals.savings)}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
            <div className="rounded-2xl border border-gray-200 p-5">
              <h2 className="text-xl font-bold">Payment</h2>
              <div className="mt-4 space-y-4">
                <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
                  Card Number
                  <input
                    className="rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-black"
                    placeholder="1234 5678 9012 3456"
                  />
                </label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
                    Expiry Date
                    <input
                      className="rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-black"
                      placeholder="MM/YY"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
                    CVV
                    <input
                      className="rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-black"
                      placeholder="123"
                    />
                  </label>
                </div>
                <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
                  Name on Card
                  <input
                    className="rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-black"
                    placeholder="Your name"
                  />
                </label>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
              <h3 className="text-lg font-bold">Payment Summary</h3>
              <div className="mt-4 space-y-3 text-sm text-gray-700">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{currencyFormatter.format(totals.discountedTotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between text-base font-bold text-gray-900">
                  <span>Total</span>
                  <span>{currencyFormatter.format(totals.discountedTotal)}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-between">
          <button
            type="button"
            onClick={previousStep}
            disabled={currentStep === 0}
            className="rounded-xl border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Back
          </button>

          <button
            type="button"
            onClick={nextStep}
            className="rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white"
          >
            {currentStep === steps.length - 1 ? 'Confirm Order' : 'Continue'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default CheckOut
