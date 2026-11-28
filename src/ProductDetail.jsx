import { useState } from "react";
import { useParams, Link, useOutletContext } from "react-router";
import ProductCanvas from "./ProductCanvas";

const PRODUCTS_3D = [
  { id: 1, name: "Exploded Luxury Watch", price: 499, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500", description: "Intricate mechanical watch model with exploded view and automatic movement.", modelUrl: "/models/watch-exploded.glb", category: "Horology", rating: { rate: 4.9, count: 128 } },
  { id: 2, name: "Sci-Fi Damaged Helmet", price: 299, image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500", description: "Detailed sci-fi helmet featuring PBR metal and weathering details.", modelUrl: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/main/2.0/DamagedHelmet/glTF-Binary/DamagedHelmet.glb", category: "Gear", rating: { rate: 4.8, count: 94 } },
  { id: 3, name: "Robot Expressive Bot", price: 349, image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=500", description: "Animated rigged robot character model with expressive personality.", modelUrl: "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/models/gltf/RobotExpressive/RobotExpressive.glb", category: "Robotics", rating: { rate: 4.7, count: 215 } },
  { id: 4, name: "Classic Rubber Duck", price: 89, image: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=500", description: "Classic Khronos sample duck model rendered in high-fidelity PBR yellow rubber.", modelUrl: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/main/2.0/Duck/glTF-Binary/Duck.glb", category: "Collectibles", rating: { rate: 4.9, count: 76 } },
];

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useOutletContext();
  const product = PRODUCTS_3D.find(p => p.id === Number(id)) || PRODUCTS_3D[0];
  const [selectedQuantity, setSelectedQuantity] = useState(1);
  const [viewMode, setViewMode] = useState('3d');

  return (
    <div style={{ maxWidth: '1000px', margin: '40px auto', padding: '24px', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', textAlign: 'left' }}>
      <Link to="/shop" style={{ display: 'inline-block', marginBottom: '20px', color: '#4f46e5', textDecoration: 'none', fontWeight: '500' }}>
        &larr; Back to Shop
      </Link>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', alignItems: 'start' }}>
        <div>
          <div style={{ marginBottom: '12px', display: 'flex', gap: '8px' }}>
            <button onClick={() => setViewMode('3d')} style={{ background: viewMode === '3d' ? '#4f46e5' : '#e5e7eb', color: viewMode === '3d' ? '#fff' : '#374151', border: 'none', padding: '6px 16px', borderRadius: '6px', cursor: 'pointer', fontWeight: '600' }}>3D View</button>
            <button onClick={() => setViewMode('2d')} style={{ background: viewMode === '2d' ? '#4f46e5' : '#e5e7eb', color: viewMode === '2d' ? '#fff' : '#374151', border: 'none', padding: '6px 16px', borderRadius: '6px', cursor: 'pointer', fontWeight: '600' }}>Photo</button>
          </div>
          {viewMode === '3d' ? <ProductCanvas product={product} height="400px" enableZoom={true} /> : <img src={product.image} alt={product.name} style={{ width: '100%', height: '400px', objectFit: 'contain', background: '#f9fafb', borderRadius: '8px' }} />}
          <p style={{ fontSize: '13px', color: '#6b7280', marginTop: '8px', textAlign: 'center' }}>* Rotate, pan, and zoom with your mouse.</p>
        </div>
        <div>
          <span style={{ fontSize: '12px', textTransform: 'uppercase', background: '#e0e7ff', color: '#4f46e5', padding: '4px 8px', borderRadius: '4px', fontWeight: '600' }}>{product.category}</span>
          <h1 style={{ fontSize: '28px', margin: '12px 0 16px', color: '#111827' }}>{product.name}</h1>
          <h2 style={{ fontSize: '24px', color: '#4f46e5', marginBottom: '20px' }}>${product.price}</h2>
          {product.rating && <div style={{ marginBottom: '16px', fontSize: '14px', color: '#4b5563' }}>⭐ {product.rating.rate} / 5 ({product.rating.count} reviews)</div>}
          <p style={{ fontSize: '16px', lineHeight: '1.6', color: '#4b5563', marginBottom: '24px' }}>{product.description}</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #d1d5db', borderRadius: '6px', overflow: 'hidden' }}>
              <button onClick={() => setSelectedQuantity(q => Math.max(1, q - 1))} style={{ padding: '8px 16px', background: '#f3f4f6', border: 'none', cursor: 'pointer' }}>-</button>
              <span style={{ padding: '8px 20px', fontWeight: '600' }}>{selectedQuantity}</span>
              <button onClick={() => setSelectedQuantity(q => q + 1)} style={{ padding: '8px 16px', background: '#f3f4f6', border: 'none', cursor: 'pointer' }}>+</button>
            </div>
            <button onClick={() => addToCart({ id: product.id, name: product.name, price: product.price, imgurl: product.image }, selectedQuantity)} style={{ background: '#4f46e5', color: '#fff', border: 'none', padding: '12px 28px', borderRadius: '6px', fontSize: '16px', fontWeight: '600', cursor: 'pointer', flex: 1 }}>Add to Cart</button>
          </div>
          <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '16px', fontSize: '14px', color: '#6b7280' }}>
            <p>✓ Free Shipping & Returns</p>
            <p>✓ 2-Year International 3D Warranty</p>
          </div>
        </div>
      </div>
    </div>
  );
}
