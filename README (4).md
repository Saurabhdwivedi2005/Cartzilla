# 🛒 eKart — Full Stack E-Commerce Web Application

eKart is a full-stack e-commerce platform built using the **MERN stack** (MongoDB, Express.js, React.js, Node.js). It allows users to browse products, filter and search listings, manage their shopping cart, and complete the order flow — all through a responsive, modern web interface.

---

## 🚀 Features

- 🛍️ **Product Listings** — Browse a catalog of products with details and images
- 🔍 **Filtering & Search** — Easily find products through filters and search options
- 🛒 **Cart Management** — Add, update, and remove items from the shopping cart
- 📦 **Order Flow** — Seamless checkout and order placement process
- 🔗 **RESTful APIs** — Clean, structured backend APIs for products, cart, and orders
- 📱 **Responsive Design** — Optimized frontend experience across devices
- 💾 **Scalable Data Storage** — MongoDB used for fast, flexible data management

---

## 🛠️ Tech Stack

| Layer      | Technology |
|------------|------------|
| Frontend   | React.js |
| Backend    | Node.js, Express.js |
| Database   | MongoDB |
| API Style  | RESTful APIs |

---

## 📂 Project Structure

```
eKart/
├── client/                 # React.js frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page-level components
│   │   ├── context/        # State management (Cart, Auth, etc.)
│   │   └── App.js
│   └── package.json
│
├── server/                 # Node.js + Express backend
│   ├── models/              # MongoDB schemas (Product, Cart, Order)
│   ├── routes/               # API route handlers
│   ├── controllers/         # Business logic
│   ├── config/                # Database connection & environment setup
│   └── server.js
│
├── .env.example
├── package.json
└── README.md
```

> Adjust the folder names above to match your actual project structure if it differs.

---

## ⚙️ Installation & Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or above)
- [MongoDB](https://www.mongodb.com/) (local instance or MongoDB Atlas)
- npm or yarn

### 1. Clone the repository
```bash
git clone https://github.com/<your-username>/eKart.git
cd eKart
```

### 2. Install dependencies

**Backend**
```bash
cd server
npm install
```

**Frontend**
```bash
cd ../client
npm install
```

### 3. Configure environment variables
Create a `.env` file inside the `server/` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

### 4. Run the application

**Start the backend server**
```bash
cd server
npm start
```

**Start the frontend**
```bash
cd client
npm start
```

The app should now be running at:
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:5000`

---

## 📡 API Overview

| Method | Endpoint             | Description                  |
|--------|-----------------------|-------------------------------|
| GET    | `/api/products`       | Get all products              |
| GET    | `/api/products/:id`   | Get a single product by ID    |
| POST   | `/api/cart`           | Add item to cart              |
| GET    | `/api/cart/:userId`   | Get cart items for a user     |
| DELETE | `/api/cart/:id`       | Remove item from cart         |
| POST   | `/api/orders`         | Place a new order             |
| GET    | `/api/orders/:userId` | Get order history for a user  |

> Update this table with your actual routes and parameters.

---

## 🖼️ Screenshots

> Add screenshots or a demo GIF here to showcase the UI (e.g., homepage, product page, cart, checkout).

```
![Homepage](screenshots/homepage.png)
![Cart Page](screenshots/cart.png)
```

---

## 🔮 Future Improvements

- User authentication & authorization (JWT-based login/signup)
- Payment gateway integration (Razorpay/Stripe)
- Admin dashboard for managing products and orders
- Order tracking and status updates
- Product reviews and ratings

---

## 🤝 Contributing

Contributions are welcome! Feel free to fork this repository, open issues, or submit pull requests.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

## 👤 Author

**Your Name**
- GitHub: [@your-username](https://github.com/your-username)
- LinkedIn: [Your LinkedIn](https://linkedin.com)
