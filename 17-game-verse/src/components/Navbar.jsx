import { useContext } from 'react'
import { Link, NavLink } from 'react-router-dom'
// import useLocalStorage from '../hooks/useLocalStorage'
import { FavoritesContext } from '../context/FavoritesContext'


const navClasses = ({ isActive }) => {
    if (isActive)
        return 'border-b-2 border-orange-500 text-orange-500 font-semibold pb-1'
    else
        return 'pb-1 font-semibold text-gray-600 hover:text-gray-900'
}

const Navbar = () => {
//   const [favorites, setFavorites] = useLocalStorage('favorites', [])
    const { favorites } = useContext(FavoritesContext)
  return (
    <nav className='border-b border-gray-200 bg-white'>
        <div className='mx-auto flex max-w-6xl items-center justify-between gap-4 p-4'>
            <Link to='/' className='text-xl font-bold'>
                Game<span className='text-orange-500'>Verse</span>
            </Link>

            <div className='flex gap-6'>
                <NavLink to='/' className={navClasses}>Home</NavLink>
                <NavLink to='/favorites' className={navClasses}>Favorites ({favorites.length})</NavLink>
                <NavLink to='/profile' className={navClasses}>Profile</NavLink>
            </div>
        </div>
    </nav>
  )
}

export default Navbar