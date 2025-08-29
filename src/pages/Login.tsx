import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

export default function Login() {
  const [username, setUser] = useState('')
  const [password, setPass] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const location = useLocation() as any

  const handle = () => {
    // hardcoded creds (from legacy HTML): abinesh / sangeetha
    if (username === 'abinesh' && password === 'sangeetha') {
      localStorage.setItem('authUser', JSON.stringify({ username }))
      const to = location.state?.from?.pathname || '/'
      navigate(to, { replace: true })
    } else {
      setError('Invalid credentials')
    }
  }

  return (
    <div className="min-h-screen grid place-items-center bg-zinc-50">
      <div className="card w-full max-w-sm">
        <h2 className="text-xl font-semibold text-center mb-4">FinanceApp Login</h2>
        <input className="input" placeholder="Username" value={username} onChange={e=>setUser(e.target.value)} />
        <input className="input" type="password" placeholder="Password" value={password} onChange={e=>setPass(e.target.value)} />
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <button className="btn w-full mt-2" onClick={handle}>Login</button>
      </div>
    </div>
  )
}
