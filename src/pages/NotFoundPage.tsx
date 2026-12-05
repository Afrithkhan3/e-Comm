
import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="flex min-h-[65vh] flex-col items-center justify-center px-6 text-center">

      <h1 className="text-8xl font-bold text-indigo-600">
        404
      </h1>

      <h2 className="mt-5 text-3xl font-semibold text-slate-900">
        Page Not Found
      </h2>

      <p className="mt-3 text-slate-500">
        The page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="mt-8 rounded-lg bg-indigo-600 px-6 py-3 text-white hover:bg-indigo-700"
      >
        Back to Home
      </Link>

    </section>
  )
}

export default NotFoundPage
