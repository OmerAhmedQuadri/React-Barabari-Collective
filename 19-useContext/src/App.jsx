import { useContext } from "react"
import { ThemeContext } from "./context/ThemeContext"
import Navbar from "./components/Navbar"
import Card from "./components/Card"

const App = () => {

  const { theme } = useContext(ThemeContext)

  return (
    <div className={theme == 'light' ? 'bg-gray-50 min-h-screen' : 'bg-gray-900 min-h-screen'}>
      <Navbar />

      <main className="mx-auto grid max-w-4xl gap-4 p-4 sm:grid-cols-3">
        <Card title={'Props'} desc={'Pass data from a parent component to child, one level at a time'} />
        <Card title={'Context'} desc={'Share data with every component inside the provider, without props'} />
        <Card title={'localStorage'} desc={'Save data in the borwser, so it is still there after a refresh'} />
      </main>
    </div>
  )
}

export default App