import { createContext, useReducer, useContext } from 'react'

// Estado inicial del carrito
const initialState = { items: [] } // cada item: {id, title, price, qty}

// Reducer del carrito
function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const item = action.payload
      const exists = state.items.find(i => i.id === item.id)
      if (exists) {
        return {
          ...state,
          items: state.items.map(i =>
            i.id === item.id ? { ...i, qty: (i.qty || 1) + 1 } : i
          ),
        }
      }
      return { ...state, items: [...state.items, { ...item, qty: 1 }] }
    }
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter(i => i.id !== action.payload) }
    case 'CLEAR_CART':
      return { ...state, items: [] }
    default:
      return state
  }
}

// Contexto + Provider
const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState)
  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  )
}

// Hook helper para usar el context
export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart debe usarse dentro de <CartProvider>')
  return ctx
}
