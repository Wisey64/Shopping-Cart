import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { OrbitControls, Environment, Center, Bounds, useGLTF } from '@react-three/drei';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js';

/**
 * Renders GLTF/GLB 3D models with smooth rotation animation.
 */
function GLTFModel({ url }) {
  const groupRef = useRef();
  const { scene } = useGLTF(url);

  useFrame((state, delta) => {
    if (groupRef.current && (url.includes('RobotExpressive') || url.includes('DamagedHelmet'))) {
      groupRef.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <group ref={groupRef}>
      <primitive object={scene} />
    </group>
  );
}

/**
 * Renders STL 3D models (e.g. Funko Pops) with PBR materials and rotation.
 */
function STLModel({ url }) {
  const groupRef = useRef();
  const geometry = useLoader(STLLoader, url);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh geometry={geometry}>
        <meshStandardMaterial color="#d97706" metalness={0.2} roughness={0.5} />
      </mesh>
    </group>
  );
}

/**
 * Fallback animated geometric shape if a 3D model fails to load.
 */
function FallbackProduct({ id }) {
  const meshRef = useRef();
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.5;
      meshRef.current.rotation.x += delta * 0.2;
    }
  });
  const colors = ['#4f46e5', '#ec4899', '#06b6d4', '#10b981'];
  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color={colors[id % colors.length]} metalness={0.8} roughness={0.2} />
    </mesh>
  );
}

/**
 * Error boundary to catch 3D loading failures gracefully.
 */
class ModelErrorBoundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error) {
    console.warn("3D Model load error, falling back to procedural shape:", error);
  }
  render() {
    if (this.state.hasError) {
      return <FallbackProduct id={this.props.productId} />;
    }
    return this.props.children;
  }
}

/**
 * Reusable 3D Product Viewport Canvas component.
 * Features automatic bounding box framing (<Bounds>), studio lighting, and orbit controls.
 */
export default function ProductCanvas({ product, height = '220px', enableZoom = false }) {
  const modelUrl = product?.modelUrl || '/models/watch-exploded.glb';
  const productId = product?.id || 1;

  return (
    <div style={{ width: '100%', height, position: 'relative', borderRadius: '8px', overflow: 'hidden', background: 'rgba(0,0,0,0.04)' }}>
      <Canvas camera={{ position: [0, 2, 5], fov: 45 }}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[5, 10, 5]} intensity={1.5} />
        <Suspense fallback={null}>
          <Bounds fit clip observe margin={1.2}>
            <Center>
              <ModelErrorBoundary productId={productId}>
                {modelUrl.endsWith('.stl') ? (
                  <STLModel url={modelUrl} />
                ) : (
                  <GLTFModel url={modelUrl} />
                )}
              </ModelErrorBoundary>
            </Center>
          </Bounds>
        </Suspense>
        <Environment preset="studio" />
        <OrbitControls enableZoom={enableZoom} autoRotate={!modelUrl.includes('watch-exploded')} autoRotateSpeed={1.5} />
      </Canvas>
    </div>
  );
}



