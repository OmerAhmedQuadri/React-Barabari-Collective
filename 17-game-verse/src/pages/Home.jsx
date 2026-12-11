import { useState, useEffect } from 'react'
import GameCard from '../components/GameCard'
import games from '../data/games.js'
// import useLocalStorage from '../hooks/useLocalStorage.js'


const Home = () => {

  const [search, setSearch] = useState('')
  // const [favorites, setFavorites] = useState(() => JSON.parse(localStorage.getItem('favorites')) || [])
  // const [favorites, setFavorites] = useLocalStorage('favorites', [])

  // // we dont need to use this anymore, since we are using useLocalStorage() hook, it will automatically update the values in local storage
  // useEffect(() => {
  //   localStorage.setItem('favorites', JSON.stringify(favorites))
  // }, [favorites])
  

  const filteredGames = games.filter(game => game.name.toLowerCase().includes(search.toLowerCase()))

  // const toggleFavorites = (id) => {
  //   if (favorites.includes(id)) {
  //     setFavorites(favorites.filter(favId => favId != id ))
  //   } else {
  //     setFavorites( [...favorites, id] )
  //   }
  // }

  return (
    <main className='mx-auto max-w-6xl p-4 '>
        <h1 className='mb-3 text-4xl font-bold text-black'>All games</h1>

        <input 
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder='Search games...'
          className='mb-4 w-full rounded-lg border border-gray-300 bg-white px-4 py-2 focus:border-orange-500 focus:outline-none'
        />
        {
          (filteredGames.length == 0) && (
            <p className='bg-white border border-gray-100 p-6 rounded-lg text-gray-700'>No games match your search.</p>
          )
        }

        <div className='grid gap-4 lg:grid-cols-3'>
            {
                filteredGames.map(game => (
                    <GameCard key={game.id} game={game} 
                    // toggleFavorites={toggleFavorites} isFavorite={favorites.includes(game.id)} 
                    />
                ))
            }
        </div>
    </main>
  )
}

export default Home