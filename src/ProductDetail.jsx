import { useState } from 'react';
import { useParams, Link, useOutletContext } from 'react-router';
import ProductCanvas from './ProductCanvas';

const PRODUCTS_3D = [
  { id: 1, name: "Exploded Luxury Watch", price: 499, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500", description: "Intricate mechanical watch model with exploded view and automatic movement.", modelUrl: "/models/watch-exploded.glb", category: "Horology", rating: { rate: 4.9, count: 128 } },
  { id: 2, name: "Sci-Fi Damaged Helmet", price: 299, image: "/helmet.png", description: "Detailed sci-fi helmet featuring PBR metal and weathering details.", modelUrl: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/main/2.0/DamagedHelmet/glTF-Binary/DamagedHelmet.glb", category: "Gear", rating: { rate: 4.8, count: 94 } },
  { id: 3, name: "Harry Potter Funko Pop", price: 129, image: "/hp-photo.png", description: "Collectible Harry Potter vinyl figure Funko Pop 3D model with exquisite detail and magical charm.", modelUrl: "/harry-potter.stl", category: "Collectibles", rating: { rate: 4.9, count: 184 } },
  { id: 4, name: "Classic Rubber Duck", price: 89, image: "/rubberduck.png", description: "Classic Khronos sample duck model rendered in high-fidelity PBR yellow rubber.", modelUrl: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/main/2.0/Duck/glTF-Binary/Duck.glb", category: "Collectibles", rating: { rate: 4.9, count: 76 } },
];

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useOutletContext();
  const product = PRODUCTS_3D.find(p => p.id === Number(id)) || PRODUCTS_3D[0];
  const [selectedQuantity, setSelectedQuantity] = useState(1);
  const [viewMode, setViewMode] = useState('3d');

  return (
    <div style={{ maxWidth: '1000px', margin: '40px auto', padding: '24px', background: 'var(--surface)', color: 'var(--text-primary)', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', textAlign: 'left' }}>
      <Link to="/shop" style={{ display: 'inline-block', marginBottom: '20px', color: 'var(--accent)', textDecoration: 'none', fontWeight: '500' }}>
        &larr; Back to Shop
      </Link>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', alignItems: 'start' }}>
        <div>
          <div style={{ marginBottom: '12px', display: 'flex', gap: '8px' }}>
            <button onClick={() => setViewMode('3d')} style={{ background: viewMode === '3d' ? 'var(--accent)' : 'var(--surface-3)', color: viewMode === '3d' ? '#fff' : 'var(--text-primary)', border: 'none', padding: '6px 16px', borderRadius: '6px', cursor: 'pointer', fontWeight: '600' }}>3D View</button>
            <button onClick={() => setViewMode('2d')} style={{ background: viewMode === '2d' ? 'var(--accent)' : 'var(--surface-3)', color: viewMode === '2d' ? '#fff' : 'var(--text-primary)', border: 'none', padding: '6px 16px', borderRadius: '6px', cursor: 'pointer', fontWeight: '600' }}>Photo</button>
          </div>
          {viewMode === '3d' ? <ProductCanvas product={product} height="400px" enableZoom={true} /> : <img src={product.image} alt={product.name} style={{ width: '100%', height: '400px', objectFit: 'contain', background: 'var(--surface-2)', borderRadius: '8px' }} />}
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '8px', textAlign: 'center' }}>* Rotate, pan, and zoom with your mouse.</p>
        </div>
        <div>
          <span style={{ fontSize: '12px', textTransform: 'uppercase', background: 'var(--accent-light)', color: 'var(--accent)', padding: '4px 8px', borderRadius: '4px', fontWeight: '600' }}>{product.category}</span>
          <h1 style={{ fontSize: '28px', margin: '12px 0 16px', color: 'var(--text-primary)' }}>{product.name}</h1>
          <h2 style={{ fontSize: '24px', color: 'var(--accent)', marginBottom: '20px' }}></h2>
          {product.rating && <div style={{ marginBottom: '16px', fontSize: '14px', color: 'var(--text-secondary)' }}>? {product.rating.rate} / 5 ({product.rating.count} reviews)</div>}
          <p style={{ fontSize: '16px', lineHeight: '1.6', color: 'var(--text-secondary)', marginBottom: '24px' }}>{product.description}</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border)', borderRadius: '6px', overflow: 'hidden', background: 'var(--surface-2)' }}>
              <button onClick={() => setSelectedQuantity(q => Math.max(1, q - 1))} style={{ padding: '8px 16px', background: 'var(--surface-3)', color: 'var(--text-primary)', border: 'none', cursor: 'pointer' }}>-</button>
              <span style={{ padding: '8px 20px', fontWeight: '600', color: 'var(--text-primary)' }}>{selectedQuantity}</span>
              <button onClick={() => setSelectedQuantity(q => q + 1)} style={{ padding: '8px 16px', background: 'var(--surface-3)', color: 'var(--text-primary)', border: 'none', cursor: 'pointer' }}>+</button>
            </div>
            <button onClick={() => addToCart({ id: product.id, name: product.name, price: product.price, imgurl: product.image }, selectedQuantity)} style={{ background: 'var(--accent)', color: '#fff', border: 'none', padding: '12px 28px', borderRadius: '6px', fontSize: '16px', fontWeight: '600', cursor: 'pointer', flex: 1 }}>Add to Cart</button>
          </div>
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '16px', fontSize: '14px', color: 'var(--text-muted)' }}>
            <p>? Free Shipping & Returns</p>
            <p>? 2-Year International 3D Warranty</p>
          </div>
        </div>
      </div>
    </div>
  );
}
