# 🛍️ MERN E-Commerce Platform

A full-stack e-commerce application built with MongoDB, Express.js, React.js, and Node.js.

## ✨ Features

### 👤 User Features
- 🔐 User Authentication (Register/Login with JWT)
- 🔍 Product Search with Filters
- 🛒 Shopping Cart Management
- 💳 Checkout System
- 📦 Order History

### 👑 Admin Features
- 📊 Admin Dashboard
- ➕ Add/Edit/Delete Products
- 📋 Order Management
- 📦 Inventory Control

## 🛠️ Tech Stack

**Frontend:** React.js, React Router, Axios, Tailwind CSS  
**Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, Bcrypt.js

## 🚀 Quick Start

### Prerequisites
- Node.js (v18+)
- MongoDB (v6+)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/rahuldounde21/ecommerce-app.git
   cd ecommerce-appInstall backend dependencies

bash
cd backend
npm install
Install frontend dependencies

bash
cd ../frontend
npm install
Set up environment variables

Create .env in backend folder:

env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your-super-secret-key
JWT_EXPIRE=30d
Create .env in frontend folder:

env
REACT_APP_API_URL=http://localhost:5000/api
Start MongoDB

bash
# Windows
net start MongoDB

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongodb
Run the application

Terminal 1 (Backend):

bash
cd backend
npm run dev
Terminal 2 (Frontend):

bash
cd frontend
npm start
Open your browser

Frontend: http://localhost:3000

Backend API: http://localhost:5000/api/test

📁 Project Structure
text
ecommerce-app/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   └── app.js
│   ├── server.js
│   └── package.json
└── frontend/
    ├── public/
    └── src/
        ├── components/
        ├── pages/
        ├── context/
        ├── services/
        ├── App.js
        └── index.js
📚 API Routes
Method	Endpoint	Description	Auth
POST	/api/auth/register	Register user	Public
POST	/api/auth/login	Login user	Public
GET	/api/auth/profile	Get user profile	Private
GET	/api/products	Get all products	Public
GET	/api/products/:id	Get single product	Public
POST	/api/products	Create product	Admin
PUT	/api/products/:id	Update product	Admin
DELETE	/api/products/:id	Delete product	Admin
GET	/api/cart	Get user cart	Private
POST	/api/cart	Add to cart	Private
PUT	/api/cart/:itemId	Update cart item	Private
DELETE	/api/cart/:itemId	Remove from cart	Private
POST	/api/orders	Create order	Private
GET	/api/orders	Get user orders	Private
👨‍💻 Author
Rahul Dounde

GitHub: @rahuldounde21

📝 License
This project is licensed under the MIT License.
