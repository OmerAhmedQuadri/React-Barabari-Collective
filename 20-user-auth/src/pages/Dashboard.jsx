import React from 'react'
import useAuth from '../hooks/useAuth'

const Dashboard = () => {
  const { user, logout } = useAuth()
  return (
    <main className='mx-auto max-w-4xl p-4'>
      <h1 className='text-2xl font-bold'>Dashboard</h1>
      <p className='mt-2 text-gray-700'>Welcome <span className='font-semibold text-orange-500'>{user}</span></p>
      <button onClick={logout} className='mt-4 bg-orange-500 px-4 py-2 text-white font-semibold rounded-lg hover:bg-orange-600'>
        Sign out
      </button>
    </main>
  )
}

export default Dashboard