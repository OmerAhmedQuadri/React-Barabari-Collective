import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Layout from "./components/Layout"
import Home from "./pages/Home"
import Favorites from "./pages/Favorites"
import Profile from "./pages/Profile"
import GameDetails from "./pages/GameDetails"
import NotFound from "./pages/NotFound"
import FavouritesProvider from "./context/FavouritesProvider"

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home />},
      { path: 'favorites', element: <Favorites />},
      { path: 'profile', element: <Profile />},
      { path: 'games/:id', element: <GameDetails />},
      { path: '*', element: <NotFound />},
    ]
  }
])


const App = () => {
  return (
    <FavouritesProvider>  
      <RouterProvider router={router}/>
    </FavouritesProvider>
  )
}

export default App