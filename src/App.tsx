
import { ShoppingBag, CheckCircle2 } from 'lucide-react'

function App() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-6 text-white">

      <div className="mb-6 rounded-2xl bg-indigo-600 p-5">
        <ShoppingBag size={48} />
      </div>

      <h1 className="text-6xl font-bold tracking-tight">
        e-<span className="text-indigo-400">Comm</span>
      </h1>

      <p className="mt-4 text-center text-lg text-slate-400">
        Modern Full-Stack E-Commerce Platform
      </p>

      <div className="mt-8 flex items-center gap-2 rounded-full bg-emerald-500/10 px-5 py-3 text-emerald-400">
        <CheckCircle2 size={20} />
        Development Environment Ready
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        {['React', 'TypeScript', 'Tailwind CSS', 'Vite'].map(
          (technology) => (
            <span
              key={technology}
              className="rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300"
            >
              {technology}
            </span>
          )
        )}
      </div>

      <a
        href="https://github.com/Afrithkhan3/e-Comm"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-10 text-slate-400 hover:text-white"
      >
        View GitHub Repository
      </a>

    </main>
  )
}

export default App
