import { useState } from 'react';
import React from 'react';
import { Link } from 'react-router';
import ProductCanvas from './ProductCanvas';

function ProductCard({name, imgurl, id, price, description, modelUrl, addToCart}){
  const [selectedQuantity, setSelectedQuantity] = useState(1);
  const [viewMode, setViewMode] = useState('3d');

  function handleAddToCart() {
    addToCart({ id, name, price, imgurl }, selectedQuantity);
  }

  function handleincrement(){
    setSelectedQuantity(prev => prev + 1);
  }

  function handledecrement(){
    if(selectedQuantity === 1) return;
    else { setSelectedQuantity(prev => prev - 1); }
  }

  const shortDescription = description.split(' ').slice(0, 14).join(' ') + (description.split(' ').length > 14 ? '...' : '');

  return (
    <div className='card' style={{ padding: '16px', display: 'flex', flexDirection: 'column', background: 'var(--surface)', color: 'var(--text-primary)' }}>
      <div style={{ marginBottom: '12px', display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '4px' }}>
          <button 
            onClick={() => setViewMode('3d')} 
            style={{ background: viewMode === '3d' ? 'var(--accent)' : 'var(--surface-3)', color: viewMode === '3d' ? '#fff' : 'var(--text-primary)', border: 'none', padding: '3px 10px', borderRadius: '4px', cursor: 'pointer', fontSize: '11px', fontWeight: '600' }}
          >
            3D View
          </button>
          <button 
            onClick={() => setViewMode('2d')} 
            style={{ background: viewMode === '2d' ? 'var(--accent)' : 'var(--surface-3)', color: viewMode === '2d' ? '#fff' : 'var(--text-primary)', border: 'none', padding: '3px 10px', borderRadius: '4px', cursor: 'pointer', fontSize: '11px', fontWeight: '600' }}
          >
            Photo
          </button>
        </div>
      </div>

      {viewMode === '3d' ? (
        <ProductCanvas product={{ id, name, price, modelUrl }} height='200px' />
      ) : (
        <img src={imgurl} alt={name} className='productimg' style={{ height: '200px', objectFit: 'contain', width: '100%', borderRadius: '8px', background: 'var(--surface-2)' }} />
      )}

      <h2 className='name' style={{ marginTop: '12px', padding: '0 0 4px', color: 'var(--text-primary)' }}>{name}</h2>
      <p className='description' style={{ padding: '0 0 8px', color: 'var(--text-secondary)' }}>{shortDescription}</p>
      <h2 className='price' style={{ padding: '0 0 12px', color: 'var(--accent)' }}></h2>

      <div className='quantitydiv' style={{ padding: '0 0 12px' }}>
        <button className='decrement' onClick={handledecrement}>-</button>
        <span className='quantityinput'>{selectedQuantity}</span>
        <button className='increment' onClick={handleincrement}>+</button>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginTop: 'auto', position: 'relative', zIndex: 5 }}>
        <button className='addtocart' onClick={handleAddToCart} style={{ margin: 0, flex: 1 }}>Add to Cart</button>
        <Link 
          to={/product/}
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            padding: '10px 14px', 
            background: 'var(--surface-2)', 
            color: 'var(--accent)', 
            borderRadius: 'var(--radius)', 
            fontSize: '13px', 
            fontWeight: '600', 
            textDecoration: 'none',
            border: '1px solid var(--border)',
            cursor: 'pointer',
            zIndex: 10
          }}
          title='View Details'
        >
          ?? Details
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;
