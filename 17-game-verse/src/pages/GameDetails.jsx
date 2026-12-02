import { useParams, Link } from 'react-router-dom'
import games from '../data/games'

const GameDetails = () => {
    const { id } = useParams()
    const game = games.find(g => g.id ==id)

    if (!game) {
        return (
            <main>
                <Link to='/'>Back</Link>
                <p>Game not found</p>
            </main>
        )
    }

  return (
    <main>
        <Link>Back</Link>

        <div>
            
        </div>
    </main>
  )
}

export default GameDetails