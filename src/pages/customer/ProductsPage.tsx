
import { Package } from 'lucide-react'

function ProductsPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-12">

      <h1 className="text-3xl font-bold text-slate-900">
        All Products
      </h1>

      <p className="mt-2 text-slate-500">
        Explore our product collection.
      </p>

      <div className="mt-10 flex flex-col items-center rounded-xl border border-slate-200 bg-white py-20">

        <Package size={56} className="text-slate-400" />

        <h2 className="mt-5 text-xl font-semibold">
          Products coming soon
        </h2>

        <p className="mt-2 text-slate-500">
          Our product catalogue is under development.
        </p>

      </div>

    </section>
  )
}

export default ProductsPage
