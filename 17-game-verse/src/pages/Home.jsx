import React from 'react'
import GameCard from '../components/GameCard'
import games from '../data/games.js'

const Home = () => {
  return (
    <main className='mx-auto max-w-6xl p-4 '>
        <h1 className='mb-3 text-4xl font-bold text-black'>All games</h1>

        <div className='grid gap-4 lg:grid-cols-3'>
            {
                games.map(game => (
                    <GameCard key={game.id} game={game}/>
                ))
            }
        </div>
    </main>
  )
}

export default Home