import React from "react";
import { Link } from "react-router";

function NavBar({ cartCount, darkMode, toggleDarkMode }) {
  return (
    <div className="navbar">
      <div className="leftnav">
        <img src="/cart-icon-28356.png" alt="logo" className="storelogo" />
        <h1 className="mystore">lumina</h1>
      </div>
      <div className="rightnav">
        <Link to="/"><button>Home</button></Link>
        <Link to="shop"><button>Shop</button></Link>
        <button onClick={toggleDarkMode} title="Toggle dark bluish theme" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          {darkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
        <Link to="cart">
          <button style={{ position: 'relative' }}>
            Cart
            {cartCount > 0 && (
              <span style={{
                position: 'absolute', top: '-2px', right: '-2px',
                background: 'var(--accent)', color: '#fff',
                fontSize: '10px', fontWeight: 700,
                borderRadius: '99px', padding: '1px 5px',
                lineHeight: 1.5, pointerEvents: 'none'
              }}>{cartCount}</span>
            )}
          </button>
        </Link>
      </div>
    </div>
  );
}

export default NavBar;
