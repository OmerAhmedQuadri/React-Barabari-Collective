import React from 'react'
import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'

const Card = ({ title, desc }) => {
    const { theme } = useContext(ThemeContext)
    const lightTheme = theme == 'light'

  return (
    <div className={lightTheme ? 'rounded-lg border border-gray-200 bg-white p-6' : 'rounded-lg border border-gray-700 bg-gra904 p-6'}>
        <h2 className='text-lg font-bold text-orange-500'>
            {title}
        </h2>
        <p className={lightTheme ? 'mt-2 text-gray-700' : 'mt-2 text-gray-300'}>
            {desc}
        </p>
    </div>
  )
}

export default Card