import { useState, useEffect, useContext } from 'react'
import { Link } from 'react-router-dom'
import GameCard from '../components/GameCard'
import games from '../data/games.js'
// import useLocalStorage from '../hooks/useLocalStorage.js'
import { FavoritesContext } from '../context/FavoritesContext.js'

const Favorites = () => {
  // const [favorites, setFavorites] = useState( () => JSON.parse(localStorage.getItem('favorites')) || [])
  // const [favorites, setFavorites] = useLocalStorage('favorites', [])
  const { favorites } = useContext(FavoritesContext)

  const favoriteGames = games.filter(game => favorites.includes(game.id))

  // useEffect(() => {
  //   localStorage.setItem('favorites', JSON.stringify(favorites))
  // }, [favorites])

  // const removeFavorites = (id) => {
  //   setFavorites(favorites.filter(favId => favId != id))
  // }
  return (
    <main className='mx-auto max-w-6xl p-4'>
      <h1 className='font-bold text-4xl mb-3'>Favorites</h1>

      {
        favoriteGames.length == 0 ? (
            <div className='rounded-lg bg-white border border-gray-100 text-gray-700 p-6'>
              <p>No favorite games yet.</p>
              <Link to={'/'} className='mt-2 inline-block font-semibold text-orange-600 hover:text-orange-700'>Browse games</Link>
            </div>
        ) : (
            <div className='grid gap-4 lg:grid-cols-3'>
              {
                favoriteGames.map(game => (
                  <GameCard game={game} key={game.id} 
                    // isFavorite={true} toggleFavorites={removeFavorites}
                  />
                ))
              }
            </div>
        )
      }
    </main>
  )
}

export default Favorites