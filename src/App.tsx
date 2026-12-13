import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Navbar from './components/ui/Navbar'
import { BrowserRouter, Route, Routes } from 'react-router'
import HeroProfile from './components/features/heroes/HeroProfile'
import HeroList from './components/features/heroes/HeroList'
import Dashboard from './components/features/dashboard/Dashboard'
import { useState } from 'react'
import Footer from './components/ui/Footer'

function App() {
  const [queryClient] = useState(() => new QueryClient())

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col">
          <Navbar/>
          <main className="flex flex-1 flex-col">
            <Routes>
              <Route path="/" element={<Dashboard/>} />
              <Route path="/heroes" element={<HeroList/>} />
              <Route path="/heroes/:id" element={<HeroProfile/>} />
            </Routes>
          </main>
          <Footer/>
        </div>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App
