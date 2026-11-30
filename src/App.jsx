import { useState, useEffect } from 'react';
import NavBar from './navbar';
import { Outlet } from 'react-router';

function App(){
  const [Cart,setCart] = useState([]);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('lumina_theme') === 'dark';
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('lumina_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('lumina_theme', 'light');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(prev => !prev);

  function updateCartQuantity(id,quantity){
    setCart(prevCart => prevCart.map((item)=> item.id === id
        ? {...item, quantity: quantity}:item)
         )
    }

  function removeFromCart(id) {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  }

  function getGrandTotal() {
    return Cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }

  function increaseCartQuantity(id){
    setCart(prevCart => prevCart.map((item)=> item.id === id
      ? {...item, quantity: item.quantity + 1}:item)
    )
  }

  function decreaseCartQuantity(id){
    setCart(prevCart => prevCart.map((item)=> item.id === id && item.quantity > 1
      ? {...item, quantity: item.quantity - 1}:item)
    )
  }

  function addToCart(product, quantity){
    setCart((prevCart)=>{
      const existing = prevCart.find((item)=> item.id === product.id)
      if(existing) {
        return prevCart.map((item) => 
          item.id === product.id
            ? {...item, quantity: item.quantity + quantity}
            : item
        );
      } else {
        return [...prevCart, {...product, quantity}]
      }
    })
  }

  return(
    <>
      <NavBar cartCount={Cart.length} />
      <button 
        onClick={toggleDarkMode}
        title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        style={{
          position: 'fixed',
          top: 'calc(var(--nav-height) + 16px)',
          right: '24px',
          zIndex: 99,
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: '50%',
          width: '42px',
          height: '42px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: 'var(--shadow-md)',
          cursor: 'pointer',
          transition: 'all 200ms ease'
        }}
      >
        <img 
          src={darkMode ? '/sun.svg' : '/moon.svg'} 
          alt='Theme switch' 
          style={{ width: '20px', height: '20px' }} 
        />
      </button>
      <Outlet context={{ addToCart, increaseCartQuantity, decreaseCartQuantity,
        updateCartQuantity, getGrandTotal, Cart, removeFromCart, darkMode, toggleDarkMode }} />
    </>
  )
}

export default App;
