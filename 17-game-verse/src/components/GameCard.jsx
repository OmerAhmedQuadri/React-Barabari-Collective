import React from 'react'
import { Link } from 'react-router-dom'

const GameCard = ({ game }) => {
  return (
    <div className='rounded-lg border border-gray-100 bg-white overflow-hidden'>
        <img src={game.image} alt={game.name} className='w-full'/>
        <div className='p-6'>
            <h2 className='font-bold text-black'>{game.name}</h2>
            <p className='text-sm text-gray-500'>{game.genre}</p>
            <Link
                to={`/games/${game.id}`}
                className='mt-3 inline-block rounded-lg bg-orange-500 px-4 py-2 text-sm text-white hover:bg-orange-600'
            >
                View details
            </Link>
            {/* <button>Add to favorites</button> */}
        </div>
    </div>
  )
}

export default GameCard