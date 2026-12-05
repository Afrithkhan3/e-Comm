
import { Link, NavLink } from 'react-router-dom'
import { ShoppingBag, ShoppingCart, User } from 'lucide-react'

function Navbar() {
  const navigation = [
    { label: 'Home', path: '/' },
    { label: 'Products', path: '/products' },
  ]

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex min-h-20 max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 md:px-8">

        <Link to="/" className="flex items-center gap-2">
          <ShoppingBag className="text-indigo-600" size={28} />

          <span className="text-2xl font-bold text-slate-900">
            e-<span className="text-indigo-600">Comm</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="flex items-center gap-6">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                isActive
                  ? 'font-semibold text-indigo-600'
                  : 'text-slate-600 hover:text-indigo-600'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-5">

          <Link
            to="/login"
            aria-label="Login"
            className="text-slate-700 hover:text-indigo-600"
          >
            <User size={23} />
          </Link>

          <Link
            to="/cart"
            aria-label="Shopping cart"
            className="text-slate-700 hover:text-indigo-600"
          >
            <ShoppingCart size={23} />
          </Link>

        </div>
      </div>
    </header>
  )
}

export default Navbar
