import './App.css'
import { Toaster } from 'react-hot-toast'
import Router from './routes/router/Router'
import { useEffect } from 'react'
function App() {
  useEffect(() => {
    const isLogged = localStorage.getItem("isLogged")
    if (isLogged === null) {
      localStorage.setItem("isLogged", "false")
    }
  }, [])
  return (
    <>
      <Router />
      <Toaster position="top-right" reverseOrder={false} />
    </>
  )
}
export default App
