import { useState } from 'react'
import LoginPage from '../LoginPage/LoginPage'
import RegisterPage from '../RegisterPage/RegisterPage'
import ForgotPage from '../ForgoPages/ForgoPage'
import ResetPage from '../ResetPage/ResetPage'

const ITEMS = [
  { id: 'login', label: 'Login', component: LoginPage },
  { id: 'register', label: 'Register', component: RegisterPage },
  { id: 'forgot', label: 'Forgot', component: ForgotPage },
  { id: 'reset', label: 'Reset', component: ResetPage },
]

export default function Dashboard() {
  const [active, setActive] = useState('login')
  const ActiveComponent = ITEMS.find(i => i.id === active)?.component || LoginPage

  return (
    <div className="min-h-screen flex bg-slate-50">
      <aside className="w-64 bg-white border-r border-slate-200 p-6">
        <h2 className="text-xl font-semibold text-slate-900 mb-6">Admin Dashboard</h2>

        <nav className="space-y-2">
          {ITEMS.map(item => (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className={`w-full text-left px-3 py-2 rounded-md transition-colors text-sm font-medium
                ${active === item.id ? 'bg-blue-600 text-white' : 'text-slate-700 hover:bg-slate-100'}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="mt-6 pt-4 border-t border-slate-100">
          <button
            onClick={() => { /* placeholder logout action */ }}
            className="w-full text-left px-3 py-2 rounded-md text-sm font-medium text-red-600 hover:bg-red-50"
          >
            Cerrar sesión
          </button>
        </div>
      </aside>

      <main className="flex-1 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-4">
            <h3 className="text-2xl font-semibold text-slate-900">
              {ITEMS.find(i => i.id === active)?.label}
            </h3>
            <p className="text-sm text-slate-500">Vista integrada para pruebas / demo</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow">
            <ActiveComponent />
          </div>
        </div>
      </main>
    </div>
  )
}