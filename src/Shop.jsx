import ProductCard from "./ProductCard";
import { useOutletContext } from "react-router";

const PRODUCTS_3D = [
  {
    id: 1,
    name: "Exploded Luxury Watch",
    price: 499.00,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    description: "An intricate mechanical watch model with an interactive exploded view mechanism, sapphire crystal glass, and automatic movement.",
    modelUrl: "/models/watch-exploded.glb",
    category: "Horology",
    rating: { rate: 4.9, count: 128 }
  },
  {
    id: 2,
    name: "Sci-Fi Damaged Helmet",
    price: 299.00,
    image: "/helmet.jpeg",
    description: "Detailed sci-fi helmet featuring advanced PBR metal and roughness materials, weathering details, and futuristic design.",
    modelUrl: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/main/2.0/DamagedHelmet/glTF-Binary/DamagedHelmet.glb",
    category: "Gear",
    rating: { rate: 4.8, count: 94 }
  },
  {
    id: 3,
    name: "Robot Expressive Bot",
    price: 349.00,
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=500",
    description: "An animated rigged robot character model complete with expressive personality, joints, and clean geometry.",
    modelUrl: "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/models/gltf/RobotExpressive/RobotExpressive.glb",
    category: "Robotics",
    rating: { rate: 4.7, count: 215 }
  },
  {
    id: 4,
    name: "Classic Rubber Duck",
    price: 89.00,
    image: "/rubberduck.jpg",
    description: "Classic Khronos sample duck model rendered in high-fidelity PBR yellow rubber with smooth shading.",
    modelUrl: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/main/2.0/Duck/glTF-Binary/Duck.glb",
    category: "Collectibles",
    rating: { rate: 4.9, count: 76 }
  },
];

function Shop(){
  const { addToCart } = useOutletContext();

  return (
    <div className="cardscontainer">
      {PRODUCTS_3D.map((card) => (
        <ProductCard
          name={card.name}
          imgurl={card.image}
          key={card.id}
          id={card.id}
          price={card.price}
          description={card.description}
          modelUrl={card.modelUrl}
          addToCart={addToCart}
        />
      ))}
    </div>
  );
}

export default Shop;


