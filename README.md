# Cartzilla — Full-Stack MERN E-Commerce Platform 🛒⚡

![Cartzilla Banner](https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80)

Cartzilla is a modern, high-performance full-stack e-commerce web application built using the **MERN** stack (**M**ongoDB/Mongoose, **E**xpress.js, **R**eact.js, **N**ode.js).

GitHub Repository: [https://github.com/Saurabhdwivedi2005/Cartzilla](https://github.com/Saurabhdwivedi2005/Cartzilla)

---

## 🌟 Key Features

- **Product Discovery & Multi-Facet Filtering**: Real-time product search with MongoDB full-text indexing, category filtering, price range slider, rating thresholds, stock availability toggle, and sorting (Price, Rating, Newest, Featured).
- **Cart Management**: Dynamic slide-out Cart Drawer, item quantity controls, promo code engine (`CARTZILLA10`), subtotal/tax/shipping fee calculations, and persistent session carts.
- **Order Checkout Workflow**: 3-step checkout wizard (Shipping Details, Payment Method, Order Review), real-time stock deduction, order confirmation with tracking IDs (`CZ-XXXXXX`), and order history view.
- **MongoDB Optimization**: Custom Mongoose schemas with compound indexes (`category + price`, `category + rating`, `price + rating`) and text indexes for optimal query execution.
- **Interactive Database Explorer**: Floating UI panel to inspect MongoDB schema indexes and test Express REST API endpoints live.

---

## 🏗 Tech Stack

- **Frontend**: React.js, Vite, Vanilla CSS Design System (Light/Dark themes, Glassmorphism, Micro-animations), Lucide Icons, Axios.
- **Backend**: Node.js, Express.js REST APIs, Morgan Logger, CORS.
- **Database**: MongoDB & Mongoose (supports live MongoDB Atlas URI and embedded in-memory database fallback).

---

## 🚀 Quick Start Instructions

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Saurabhdwivedi2005/Cartzilla.git
   cd Cartzilla
   ```

2. **Install & Run Server (Backend)**:
   ```bash
   cd server
   npm install
   npm run dev
   ```
   *Express server will run at `http://localhost:5000`*

3. **Install & Run Client (Frontend)**:
   ```bash
   cd client
   npm install
   npm run dev
   ```
   *React app will run at `http://localhost:3000`*

---

## 📡 RESTful API Overview

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/products` | `GET` | Fetch products with search, multi-facet filtering, sorting & pagination |
| `/api/products/categories` | `GET` | Get product category list with counts |
| `/api/products/schema-indexes` | `GET` | Inspect MongoDB schema fields and active indexes |
| `/api/cart` | `GET` | Fetch active cart details |
| `/api/cart/items` | `POST` | Add product to cart or update quantity |
| `/api/cart/promo` | `POST` | Apply discount promo code |
| `/api/orders` | `POST` | Create new order & deduct product stock |
| `/api/orders` | `GET` | List past user orders |
| `/api/health` | `GET` | Server health check endpoint |
