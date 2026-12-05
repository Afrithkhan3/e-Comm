
const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 md:flex-row">

        <h2 className="text-xl font-bold text-slate-900">
          e-<span className="text-indigo-600">Comm</span>
        </h2>

        <p className="text-sm text-slate-500">
          © {currentYear} e-Comm. All rights reserved.
        </p>

        <p className="text-sm text-slate-500">
          Modern E-Commerce Platform
        </p>

      </div>
    </footer>
  )
}

export default Footer
