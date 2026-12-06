
import { Link } from 'react-router-dom'
import { ArrowRight, ShoppingBag } from 'lucide-react'

function HomePage() {
  return (
    <section className="mx-auto flex min-h-[65vh] max-w-7xl flex-col items-center justify-center px-6 py-16 text-center">

      <div className="mb-6 rounded-2xl bg-indigo-100 p-5">
        <ShoppingBag size={48} className="text-indigo-600" />
      </div>

      <p className="mb-4 font-medium tracking-widest text-indigo-600">
        WELCOME TO E-COMM
      </p>

      <h1 className="text-4xl font-bold text-slate-900 md:text-6xl">
        Discover. Shop. Enjoy.
      </h1>

      <p className="mt-5 max-w-xl text-lg text-slate-600">
        Discover quality products and enjoy a modern
        online shopping experience.
      </p>

      <Link
        to="/products"
        className="mt-8 inline-flex items-center gap-3 rounded-lg bg-indigo-600 px-7 py-4 font-medium text-white transition-colors hover:bg-indigo-700"
      >
        Explore Products
        <ArrowRight size={20} />
      </Link>

    </section>
  )
}

export default HomePage
