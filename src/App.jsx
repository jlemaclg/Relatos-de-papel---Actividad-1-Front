import { CartProvider } from './context/CartContext'
import AppRouter from './router/AppRouter'
import Navbar from './components/Navbar'

function App() {
  return (
    <CartProvider>
      <Navbar />
      <AppRouter />
    </CartProvider>
  )
}

export default App
