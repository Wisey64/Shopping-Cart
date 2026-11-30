# 3D E-Commerce Shopping Cart Showcase 🛍️✨

An immersive e-commerce store web application featuring interactive 3D product viewports, expandable 3D inspection pages, and real-time model manipulation powered by **React**, **React Three Fiber (R3F)**, **Three.js**, and **Drei**.

*Originally built as the final project for The Odin Project's React curriculum, upgraded with cutting-edge 3D capabilities.*

---

## 🚀 Key Features

* **Interactive 3D Product Cards**: Every product card in the store catalog features a live, responsive 3D viewport with studio environment lighting (`@react-three/drei`) and automatic rotation.
* **Expandable 3D Product Detail Pages (`/product/:id`)**: Dedicated inspection pages where users can freely rotate, pan, and zoom around high-fidelity 3D models.
* **Dual 3D / 2D Photo Toggle**: Seamlessly switch between inspecting the interactive 3D model and viewing clean product photos (with transparent backgrounds).
* **Multi-Format 3D Asset Support**: Supports loading both binary `.glb/.gltf` assets (like the exploded luxury watch and sci-fi helmet) and `.stl` mesh files (like the Harry Potter Funko Pop).
* **Automatic Viewport Framing (`<Bounds>`)**: Dynamic bounding box calculation ensures every model automatically fits and frames neatly in the camera view without requiring manual zoom.
* **Robust Error Boundaries**: Gracefully falls back to animated 3D geometric shapes if any model fails to load.
* **Fully Connected Shopping Cart**: Integrated quantity selectors, pricing calculations, and cart state synchronization.

---

## 🛠️ Tech Stack

* **Frontend Framework**: React 18, React Router
* **3D Graphics & Rendering**: Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`)
* **Bundler & Build Tool**: Vite (with manual vendor chunk splitting for optimized performance)
* **Styling**: Modern CSS

---

## 📦 Project Structure

```text
shopping-cart-repo/
├── public/
│   ├── models/            # 3D model files (.glb)
│   ├── harry-potter.stl   # Funko Pop STL model
│   ├── helmet.png         # Transparent helmet photo
│   ├── hp-photo.png       # Transparent Harry Potter photo
│   └── rubberduck.png     # Transparent rubber duck photo
├── src/
│   ├── App.jsx            # Main app layout & routing
│   ├── Shop.jsx           # 3D Product catalog grid
│   ├── ProductCard.jsx    # Store card with 3D canvas & photo toggle
│   ├── ProductDetail.jsx  # Expandable detail view with full 3D inspection
│   ├── ProductCanvas.jsx  # Reusable R3F viewport (GLTF/STL loaders & <Bounds>)
│   ├── Cart.jsx           # Shopping cart management
│   ├── Home.jsx           # Landing / home view
│   └── index.css          # Global styles
├── package.json
└── vite.config.js         # Vite configuration & chunk optimization
```

---

## ⚙️ Getting Started & Installation

1. **Clone the Repository & Branch**:
   ```bash
   git clone https://github.com/Wisey64/Shopping-Cart.git
   cd Shopping-Cart
   git checkout 3d
   ```

2. **Install Dependencies**:
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Run the Development Server**:
   ```bash
   npm run dev
   ```

4. **Build for Production**:
   ```bash
   npm run build
   ```

---

## 📄 License
MIT License. Created as an immersive 3D e-commerce showcase.

