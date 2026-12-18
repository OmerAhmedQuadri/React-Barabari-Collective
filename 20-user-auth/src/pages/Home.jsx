import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <main className='mx-auto max-w-4xl px-4'>
      <h1 className='text-3xl font-bold'>Home</h1>
      <p className='mt-2 text-gray-700'>Everyone can see this page. The dashboard is only for loggedin users!</p>
      <Link to={'/dashboard'} className='mt-4 bg-orange-500 px-4 py-2 text-white font-semibold rounded-lg inline-block'>Open Dasboard</Link>
    </main>
  )
}

export default Home