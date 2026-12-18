import { useState } from 'react'
import { replace, useLocation, useNavigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

const Login = () => {
  const [name, setName] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const redirectPath = location.state?.path || '/dashboard'

  const handleLogin = (e) => {
    e.preventDefault()
    if(name.trim() == '') return

    login(name.trim())

    // figureout a way to stop loggedin users from access login page directly
    // they should logout first then they should be able to access the login page
    navigate(redirectPath, { replace: true })
  }

  return (
    <main className='mx-auto max-w-md p-4'>
      <form onSubmit={handleLogin} className='rounded-lg border border-gray-200 bg-white p-6'>
        <h1 className='text-2xl font-bold text-gray-900'>Welcome, please login</h1>

        <label className='block font-semibold text-gray-700 mt-4' >
          Name
          <input type="text" value={name} onChange={e => setName(e.target.value)}
            className='mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 font-normal '
          />
        </label>

        <button type='submit' className='mt-4 w-full rounded-lg bg-orange-500 px-4 py-2 font-semibold text-white'>
          Login
        </button>
      </form>
    </main>
  )
}

export default Login