import Header from './components/Header'
import Footer from './components/Footer'
import Router from './router/Router'
import './App.css'

function App() {
  return (
    <>
      {/* Shared navigation */}
      <Header />

      {/* Display the current page */}
      <Router />

      {/* Shared footer */}
      <Footer />
    </>
  )
}

export default App