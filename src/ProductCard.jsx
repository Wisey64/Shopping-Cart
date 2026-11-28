import { useState } from "react";
import React from "react";
import { Link } from "react-router";
import ProductCanvas from "./ProductCanvas";

function ProductCard({name, imgurl, id, price, description, modelUrl, addToCart}){

const [selectedQuantity, setSelectedQuantity] = useState(1);
const [viewMode, setViewMode] = useState('3d');

function handleAddToCart() {
  addToCart(
    {
      id,
      name,
      price,
      imgurl
    },
    selectedQuantity
  );
}

function handleincrement(){
     setSelectedQuantity(prev => prev+1)
}

function handledecrement(){
    if(selectedQuantity===1) return
    else{setSelectedQuantity(prev => prev-1)}
}

const shortDescription = description.split(' ').slice(0, 18).join(' ') + (description.split(' ').length > 18 ? '...' : '');
    return(
    <>
      <div className="card">
        <div style={{ marginBottom: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link 
            to={`/product/${id}`}
            style={{ fontSize: '13px', color: '#4f46e5', textDecoration: 'none', fontWeight: '600' }}
          >
            🔍 View Details & 3D &rarr;
          </Link>
          <div style={{ display: 'flex', gap: '4px' }}>
            <button 
              onClick={() => setViewMode('3d')} 
              style={{ background: viewMode === '3d' ? '#4f46e5' : '#e5e7eb', color: viewMode === '3d' ? '#fff' : '#374151', border: 'none', padding: '2px 8px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: '500' }}
            >
              3D View
            </button>
            <button 
              onClick={() => setViewMode('2d')} 
              style={{ background: viewMode === '2d' ? '#4f46e5' : '#e5e7eb', color: viewMode === '2d' ? '#fff' : '#374151', border: 'none', padding: '2px 8px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: '500' }}
            >
              Photo
            </button>
          </div>
        </div>

        {viewMode === '3d' ? (
          <ProductCanvas product={{ id, name, price, modelUrl }} />
        ) : (
          <img src={imgurl} alt={name} className="productimg" style={{ height: '220px', objectFit: 'contain', width: '100%' }} />
        )}

        <h2 className="name">{name}</h2>
        <p className="description">{shortDescription}</p>
        <h2 className="price">${price}</h2>
        <div className="quantitydiv">
  <button className="decrement" onClick={handledecrement}>-</button>
  <span className="quantityinput">{selectedQuantity}</span>
  <button className="increment" onClick={handleincrement}>+</button>
</div>
        <button className="addtocart"  onClick={handleAddToCart} >Add to Cart</button>
        
      </div>
    </>
    )
}

export default ProductCard;
