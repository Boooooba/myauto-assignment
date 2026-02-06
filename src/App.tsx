import './App.css'
import { SearchPage } from './features/search/SearchPage'
import { Header } from './components/ui/Header'

function App() {

  return (
  <div className="min-h-screen bg-[#F3F3F3] flex flex-col">
      <Header />
      <main className="flex-1">
        <SearchPage />
      </main>
    </div>
  )
}

export default App
