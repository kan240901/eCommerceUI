import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const orders = [
  {
    id: 'ORD-1024',
    status: 'On the way',
    date: '15 Jul 2026',
    total: 2098,
    items: [
      {
        name: 'Majestic Man Printed Cotton Kurta',
        image: 'https://picsum.photos/seed/kurta1/600/800',
      },
      {
        name: 'Manyavar Solid Cotton Kurta',
        image: 'https://picsum.photos/seed/kurta2/600/800',
      },
    ],
    eta: 'Arriving tomorrow',
  },
  {
    id: 'ORD-1023',
    status: 'Delivered',
    date: '11 Jul 2026',
    total: 1299,
    items: [
      {
        name: 'Fabindia Linen Blend Kurta',
        image: 'https://picsum.photos/seed/kurta3/600/800',
      },
    ],
    eta: 'Delivered on 11 Jul',
  },
  {
    id: 'ORD-1022',
    status: 'Cancelled',
    date: '08 Jul 2026',
    total: 799,
    items: [
      {
        name: 'Kisah Embroidered Festive Kurta',
        image: 'https://picsum.photos/seed/kurta4/600/800',
      },
    ],
    eta: 'Order cancelled',
  },
  {
    id: 'ORD-1021',
    status: 'Returned',
    date: '03 Jul 2026',
    total: 699,
    items: [
      {
        name: 'Libas Regular Fit Cotton Kurta',
        image: 'https://picsum.photos/seed/kurta6/600/800',
      },
    ],
    eta: 'Return initiated',
  },
]

const filters = ['All Orders', 'On the way', 'Delivered', 'Cancelled', 'Returned']

const statusStyles = {
  'On the way': 'bg-blue-100 text-blue-700',
  Delivered: 'bg-emerald-100 text-emerald-700',
  Cancelled: 'bg-rose-100 text-rose-700',
  Returned: 'bg-amber-100 text-amber-700',
}

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

const OrderHistory = () => {
  const [activeFilter, setActiveFilter] = useState('All Orders')

  const filteredOrders =
    activeFilter === 'All Orders'
      ? orders
      : orders.filter((order) => order.status === activeFilter)

  const totalOrderCount = orders.length
  const totalSpend = orders.reduce((sum, order) => sum + order.total, 0)
  const navigate = useNavigate();
  const handleOrderClick =()=>{
    navigate(`/account/order/${5}`);
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 text-gray-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-3xl bg-white p-6 shadow-sm md:p-8">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-rose-500">
            My Orders
          </p>
          <h1 className="mt-2 text-3xl font-bold">Order History</h1>
        </div>

        <div className="grid gap-6 lg:grid-cols-[250px_1fr]">
          <aside className="rounded-2xl border border-gray-200 bg-gray-50 p-4">
            <h2 className="text-lg font-bold">Filter</h2>
            <div className="mt-4 space-y-2">
              {filters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`w-full rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${
                    activeFilter === filter
                      ? 'bg-black text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </aside>

          <section className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4">
                <p className="text-sm text-gray-500">All Orders</p>
                <p className="mt-1 text-2xl font-bold">{totalOrderCount}</p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4">
                <p className="text-sm text-gray-500">Total Spend</p>
                <p className="mt-1 text-2xl font-bold">{currencyFormatter.format(totalSpend)}</p>
              </div>
            </div>

            {filteredOrders.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-8 text-center text-gray-500">
                No orders found for this filter.
              </div>
            ) : (
              filteredOrders.map((order) => (
                <article
                  key={order.id}
                  className="rounded-2xl border border-gray-200 p-5 shadow-sm"
                  onClick={()=>{handleOrderClick()}}
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div >
                      <div className="flex items-center gap-3">
                        <h3 className="text-lg font-bold">{order.id}</h3>
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[order.status]}`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-gray-500">Placed on {order.date}</p>
                    </div>

                    <div className="text-left sm:text-right">
                      <p className="text-lg font-bold">{currencyFormatter.format(order.total)}</p>
                      <p className="text-sm text-gray-500">{order.eta}</p>
                    </div>
                  </div>

                  <div className="mt-4 rounded-xl bg-gray-50 p-4">
                    <p className="text-sm font-semibold text-gray-700">Items</p>
                    <div className="mt-3 flex flex-wrap gap-3">
                      {order.items.map((item) => (
                        <div
                          key={item.name}
                          className="flex items-center gap-3 rounded-xl bg-white p-2 shadow-sm"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-16 w-16 rounded-lg object-cover"
                          />
                          <span className="text-sm font-medium text-gray-700">{item.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              ))
            )}
          </section>
        </div>
      </div>
    </div>
  )
}

export default OrderHistory
