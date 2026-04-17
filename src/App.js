import { createElement, useMemo, useState } from 'react'
import CartSidebar from './components/CartSidebar.js'
import Footer from './components/Footer.js'
import Hero from './components/Hero.js'
import Navbar from './components/Navbar.js'
import ProductGrid from './components/ProductGrid.js'
import { PRODUCTS } from './data/products.js'

const h = createElement

function App() {
  const [search, setSearch] = useState('')
  const [cartItems, setCartItems] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  const filteredProducts = useMemo(
    () =>
      PRODUCTS.filter((product) =>
        product.title.toLowerCase().includes(search.trim().toLowerCase()),
      ),
    [search],
  )

  const addToCart = (product) => {
    setCartItems((currentItems) => {
      const existing = currentItems.find((item) => item.id === product.id)
      if (existing) {
        return currentItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        )
      }
      return [...currentItems, { ...product, quantity: 1 }]
    })
    setIsCartOpen(true)
  }

  const updateQuantity = (id, delta) => {
    setCartItems((currentItems) =>
      currentItems
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return h(
    'div',
    { className: 'min-h-screen bg-slate-50 text-slate-800' },
    h(Navbar, {
      search,
      setSearch,
      cartCount,
      onOpenCart: () => setIsCartOpen(true),
    }),
    h(
      'main',
      { className: 'mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8' },
      h(Hero),
      h(ProductGrid, { products: filteredProducts, onAddToCart: addToCart }),
    ),
    h(CartSidebar, {
      cartItems,
      isOpen: isCartOpen,
      subtotal,
      onClose: () => setIsCartOpen(false),
      onUpdateQuantity: updateQuantity,
    }),
    isCartOpen
      ? h('button', {
          onClick: () => setIsCartOpen(false),
          className: 'fixed inset-0 z-30 bg-slate-900/40',
          'aria-label': 'Close cart overlay',
        })
      : null,
    h(Footer),
  )
}

export default App
