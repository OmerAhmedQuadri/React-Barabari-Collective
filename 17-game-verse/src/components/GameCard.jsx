import { useContext } from 'react'
import { Link } from 'react-router-dom'
import '/fallback-image.jpg'
import { FavoritesContext } from '../context/FavoritesContext'

const GameCard = ({ game }) => {
  const { favorites, toggleFavorites } = useContext(FavoritesContext)
  const isFavorite = favorites.includes(game.id)

  return (
    <div className='rounded-lg border border-gray-100 bg-white overflow-hidden'>
      {/* implement fallback image as assignment, dont use || operator as it will fail */}
        <img src={game.image} alt={game.name} className='w-full' onError={e => {e.target.onError = null; e.target.src = '/fallback-image.jpg'} }/>
        <div className='p-6'>
            <h2 className='font-bold text-black'>{game.name}</h2>
            <p className='text-sm text-gray-500'>{game.genre}</p>
            <div className='mt-3 flex gap-2'>
              <Link
                  to={`/games/${game.id}`}
                  className='inline-block rounded-lg bg-orange-500 px-4 py-2 text-sm text-white hover:bg-orange-600'
                  >
                  View details
              </Link>


              {/* <button>Add to favorites</button> */}
              <button 
                className={isFavorite
                  ? 'border border-orange-500 bg-orange-50 px-4 py-2 text-sm text-orange-600 hover:text-orange-700 hover:bg-orange-100 rounded-lg' 
                  : 'border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:border-orange-500 rounded-lg'
                }
                onClick={() => toggleFavorites(game.id)}
                >
                { isFavorite ? 'Remove favorite' : 'Add to favorite' }
              </button>
              
            </div>
        </div>
    </div>
  )
}

export default GameCard