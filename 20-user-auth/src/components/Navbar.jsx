import { Link } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

const Navbar = () => {
  const { user, logout } = useAuth()

  return (
    <nav className='border-b border-gray-200 bg-white'>
      <div className='mx-auto flex max-w-4xl items-center justify-between gap-4 p-4'>
        <Link to={'/'} className='text-xl font-bold text-gray-900'>
          Auth-Demo
        </Link>

        <div className='flex items-center gap-4'>
          <Link to={'/'} className='font-semibold text-gray-600 hover:text-gray-900'>
            Home
          </Link>

          { user ? (
            <>
              <Link to={'/dashboard'} className='font-semibold text-gray-600 hover:text-gray-900'>
                Dashboard
              </Link>
              <button onClick={logout} className=' rounded-lg bg-orange-500 px-4 py-2 font-semibold text-white '>
                Logout
              </button>
            
            </>
            
          ) : (
            <Link to={'/login'} className=' rounded-lg bg-orange-500 px-4 py-2 font-semibold text-white '>
              Login
            </Link>

          )

          }

        </div>
      </div>
    </nav>
  )
}

export default Navbar