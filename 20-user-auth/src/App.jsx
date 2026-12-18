import { createBrowserRouter, RouterProvider } from "react-router-dom"
// import AuthProvider from 
// 
import Layout from "./components/Layout"
import Home from "./pages/Home"
import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import NotFound from "./pages/NotFound"
import RequireAuth from "./components/RequireAuth"

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home />},
      { path: 'login', element: <Login />},

      // protected route, RequireAuth decides if the access it available
      { path: 'dashboard', element: <RequireAuth> <Dashboard /> </RequireAuth>},
      { path: '*', element: <NotFound />},
    ]
  }
])

const App = () => {
  return (
    <RouterProvider router={router} />
  )
}

export default App