import { useState } from 'react'
import './App.css'

const PRODUCTS = [
  { 
    id: 1, 
    name: "Air Jordan 1", 
    price: 180, 
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=60" 
  },
  { 
    id: 2, 
    name: "Nike Dunk Low", 
    price: 110, 
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=500&q=60" 
  },
  { 
    id: 3, 
    name: "New Balance 550", 
    price: 140, 
    image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=500&q=60" 
  },
  { 
    id: 4, 
    name: "Adidas Forum", 
    price: 100, 
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=500&q=60" 
  },
  { 
    id: 5, 
    name: "Converse Chuck 70", 
    price: 85, 
    // NEW WORKING IMAGE
    image: "https://images.unsplash.com/photo-1543508282-6319a3e2621f?auto=format&fit=crop&w=500&q=60" 
  },
  { 
    id: 6, 
    name: "Vans Old Skool", 
    price: 75, 
    // NEW WORKING IMAGE
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=500&q=60" 
  },
  { 
    id: 7, 
    name: "Puma Suede", 
    price: 90, 
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=500&q=60" 
  },
  { 
    id: 8, 
    name: "Reebok Club C", 
    price: 80, 
    image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=500&q=60" 
  },
]

function App() {
  const [cart, setCart] = useState([])

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(item => item.id === product.id)
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      } else {
        return [...prevCart, { ...product, quantity: 1 }]
      }
    })
  }

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId))
  }

  const updateQuantity = (productId, amount) => {
    setCart(prevCart => {
      return prevCart.map(item => {
        if (item.id === productId) {
          const newQuantity = Math.max(1, item.quantity + amount)
          return { ...item, quantity: newQuantity }
        }
        return item
      })
    })
  }

  const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0)

  return (
    <div className="app-container">
      {/* LEFT SIDE */}
      <div className="product-section">
        <h1>POS Terminal</h1>
        <div className="product-grid">
          {PRODUCTS.map(product => (
            <div key={product.id} className="card">
              <div className="card-image">
                <img src={product.image} alt={product.name} />
              </div>
              <div className="card-info">
                <h3>{product.name}</h3>
                <p>${product.price}</p>
              </div>
              <button onClick={() => addToCart(product)}>Add Item</button>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="cart-sidebar">
        <div className="cart-header">
          <h2>Current Order ({cart.length})</h2>
        </div>
        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <p>Cart is empty</p>
              <p style={{fontSize:'0.8rem', marginTop:'10px'}}>Select items to begin</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="cart-item">
                <div style={{display:'flex', alignItems:'center', gap:'12px'}}>
                  <img src={item.image} alt={item.name} className="cart-thumb" />
                  <div>
                    <h4>{item.name}</h4>
                    <p>${item.price} x {item.quantity}</p>
                  </div>
                </div>
                <div className="actions">
                  <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                  <button className="remove-btn" onClick={() => removeFromCart(item.id)}>×</button>
                </div>
              </div>
            ))
          )}
        </div>
        <div className="cart-total">
          <h3>Total: ${totalPrice.toFixed(2)}</h3>
        </div>
      </div>
    </div>
  )
}

export default App