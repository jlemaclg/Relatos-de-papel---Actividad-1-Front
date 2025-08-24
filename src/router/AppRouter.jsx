import { Routes, Route } from 'react-router-dom'
import Landing from '../pages/Landing'
import Home from '../pages/Home'
import BookDetail from '../pages/BookDetail'
import Checkout from '../pages/Checkout'
import NotFound from '../pages/NotFound'

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/home" element={<Home />} />
      <Route path="/book/:id" element={<BookDetail />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
