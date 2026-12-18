import React from 'react'

const NotFound = () => {
  return (
    <main className='mx-auto max-w-4xl p-4'>
      <h1 className=' text-3xl font-bold '>Page not found</h1>
      <p className='mt-2 text-gray-700'>There is no page at this address</p>
      <button className='mt-4 inline-block font-semibold text-orange-500 hover:text-orange-600'>
        Go Home
      </button>
    </main>
  )
}

export default NotFound