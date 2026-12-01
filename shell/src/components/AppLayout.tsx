
import { NavLink, Outlet } from 'react-router-dom'

function AppLayout() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <aside className="fixed left-0 top-0 h-screen w-60 border-r border-slate-800 bg-slate-900 p-5">
        <h1 className="mb-8 text-xl font-bold">
          MicroFront Admin
        </h1>

        <nav className="flex flex-col gap-2">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `rounded-lg px-4 py-3 ${
                isActive
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:bg-slate-800'
              }`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/users"
            className={({ isActive }) =>
              `rounded-lg px-4 py-3 ${
                isActive
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:bg-slate-800'
              }`
            }
          >
            Users
          </NavLink>
        </nav>
      </aside>

      <main className="ml-60 p-8">
        <Outlet />
      </main>
    </div>
  )
}

export default AppLayout
