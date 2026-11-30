import { useState, useEffect } from 'react'
import NavBar from './navbar'
import { Outlet } from 'react-router'

function App(){
  const [Cart,setCart] = useState([])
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
        ? {...item, quantity: item.quantity +1}:item)
         )
    }

    function decreaseCartQuantity(id){
        setCart(prevCart => prevCart.map((item)=> item.id === id && item.quantity >1
        ? {...item, quantity: item.quantity -1}:item)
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
        
        } else{
          return [...prevCart, {...product, quantity}]
          }
        })
  }
  return(
    <>
      <NavBar cartCount={Cart.length} darkMode={darkMode} toggleDarkMode={toggleDarkMode}></NavBar>
      <Outlet context={{ addToCart,increaseCartQuantity,decreaseCartQuantity,
        updateCartQuantity,getGrandTotal, Cart,removeFromCart, darkMode, toggleDarkMode }}></Outlet>

    </>
  )
}

export default App

