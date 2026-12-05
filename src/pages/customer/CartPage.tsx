
import { ShoppingCart } from 'lucide-react'
import { Link } from 'react-router-dom'

function CartPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-12">

      <h1 className="text-3xl font-bold text-slate-900">
        Shopping Cart
      </h1>

      <div className="mt-10 flex flex-col items-center rounded-xl border border-slate-200 bg-white py-20">

        <ShoppingCart size={56} className="text-slate-400" />

        <h2 className="mt-5 text-xl font-semibold">
          Your cart is empty
        </h2>

        <p className="mt-2 text-slate-500">
          Start exploring our product collection.
        </p>

        <Link
          to="/products"
          className="mt-6 rounded-lg bg-indigo-600 px-6 py-3 text-white hover:bg-indigo-700"
        >
          Continue Shopping
        </Link>

      </div>

    </section>
  )
}

export default CartPage
