import { Outlet, NavLink, useNavigate } from 'react-router-dom'

export default function Shell() {
  const navigate = useNavigate()
  const logout = () => {
    localStorage.clear()
    navigate('/login')
  }

  return (
    <div className="min-h-screen grid" style={{ gridTemplateColumns: 'var(--sidebar-w) 1fr' }}>
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col bg-zinc-900 text-zinc-100">
        <div className="px-6 py-5 text-lg font-semibold">FinanceApp</div>
        <nav className="flex-1 px-2 space-y-1">
          <NavLink to="/" end className={({isActive}) => 'block px-4 py-2 rounded-lg ' + (isActive ? 'bg-zinc-800' : 'hover:bg-zinc-800')}>Dashboard</NavLink>
          <NavLink to="/reports" className={({isActive}) => 'block px-4 py-2 rounded-lg ' + (isActive ? 'bg-zinc-800' : 'hover:bg-zinc-800')}>Reports</NavLink>
          <NavLink to="/account" className={({isActive}) => 'block px-4 py-2 rounded-lg ' + (isActive ? 'bg-zinc-800' : 'hover:bg-zinc-800')}>Account</NavLink>
          <NavLink to="/settings" className={({isActive}) => 'block px-4 py-2 rounded-lg ' + (isActive ? 'bg-zinc-800' : 'hover:bg-zinc-800')}>Settings</NavLink>
          <NavLink to="/messages" className={({isActive}) => 'block px-4 py-2 rounded-lg ' + (isActive ? 'bg-zinc-800' : 'hover:bg-zinc-800')}>Messages</NavLink>
        </nav>
        <div className="p-4">
          <button onClick={logout} className="btn w-full">Logout</button>
        </div>
      </aside>

      {/* Main */}
      <div className="min-h-screen bg-zinc-50">
        <header className="sticky top-0 z-10 bg-white border-b border-zinc-200 px-4 md:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button className="md:hidden btn-outline" onClick={()=>alert('Open sidebar on mobile (left as exercise).')}>Menu</button>
            <span className="text-lg font-semibold">Financial Management</span>
          </div>
          <div className="text-sm text-zinc-500">v0.0.1</div>
        </header>
        <main className="p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
