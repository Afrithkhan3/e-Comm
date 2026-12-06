
import { UserRound } from 'lucide-react'

function LoginPage() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center px-6 py-12">

      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">

        <UserRound
          size={48}
          className="mx-auto text-indigo-600"
        />

        <h1 className="mt-5 text-3xl font-bold">
          Welcome Back
        </h1>

        <p className="mt-3 text-slate-500">
          User authentication is coming soon.
        </p>

      </div>

    </section>
  )
}

export default LoginPage
