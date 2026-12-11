import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'

const Navbar = () => {
    const { theme, toggleTheme } = useContext(ThemeContext)

  return (
    <nav className={theme == 'light' ? 'border-b border-gray-200 bg-white' : 'border-b border-gray-700 bg-gray-800'}>
        <div className='mx-auto flex items-center justify-between p-4'>
            <h1 className={theme == 'light' ? 'text-xl font-bold text-gray-900' : 'text-xl font-bold text-white'}>
                Theme app
            </h1>

            <button 
                className={'rounded-lg bg-orange-500 px-4 py-2 font-semibold text-white'}
                onClick={toggleTheme}>{theme == 'light' ? 'Dark mode' : 'Light mode'}</button>
        </div>
    </nav>
  )
}

export default Navbar