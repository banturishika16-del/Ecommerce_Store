# 🛒 Smart E-Commerce Web Application

A full-stack E-Commerce web application developed using HTML, CSS, JavaScript, Node.js, Express.js, and MySQL. The application enables users to browse products, search and filter items, manage their shopping cart, place orders, and view order history through a secure JWT-based authentication system.

## 🌟 Highlights

- 🔐 Secure JWT Authentication
- 🛒 Complete Shopping Cart System
- 📦 Order Management
- 🔍 Product Search & Filters
- 📱 Responsive Design


---

## 🚀 Features

### 🔐 Authentication
- User Registration
- Secure Login
- JWT Authentication

### 🛍 Product Management
- Product Listing
- Product Details
- Search Products
- Sort by Price
- Category Filtering

### 🛒 Shopping Cart
- Add Products to Cart
- Update Product Quantity
- Remove Products
- Automatic Total Price Calculation

### 📦 Order Management
- Place Orders
- Order History

### 👤 User Features
- User Profile
- Toast Notifications
- Responsive Design

## 🛠 Tech Stack

### Frontend
- HTML5
- CSS3
- JavaScript (ES6)

### Backend
- Node.js
- Express.js

### Database
- MySQL

### Authentication
- JSON Web Token (JWT)

### Tools
- VS Code
- Git
- GitHub
- Postman

---

## 🗄 Database Tables

- users
- products
- cart
- orders
- order_items

---

## 📁 Project Structure

```
Smart-Ecommerce/
│
├── client/
│   ├── css/
│   ├── images/
│   ├── js/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── products.html
│   ├── product.html
│   ├── cart.html
│   ├── orders.html
│   └── profile.html
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
https://github.com/banturishika16-del/Smart-E-Commerce-Web-Application.git
```

### Install Backend Dependencies

```bash
cd server
npm install
```

### Configure Environment Variables

Create a `.env` file inside the `server` folder.

```
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=ecommerce

JWT_SECRET=your_secret_key
```

### Start Server

```bash
npm start
```

or

```bash
npm run dev
```

---

## 📸 Screenshots

### 🏠 Home Page

![Home](screenshots/home.png)

---

### 🛍 Products Page

![Products](screenshots/products.png)

---

### 📄 Product Details Page

![Product Details](screenshots/product_details.png)

---

### 🛒 Shopping Cart

![Cart](screenshots/cart.png)

---

### 📦 Orders Page

![Orders](screenshots/orders.png)

---

### 👤 User Profile

![Profile](screenshots/profile.png)

---

### 🔐 Login Page

![Login](screenshots/login.png)

---

### 📝 Registration Page

![Register](screenshots/registration.png)



---

## 👨‍💻 Author

**Bantu Rishika**

Computer Science Engineering Student

Developed as a Full Stack Web Development project using HTML, CSS, JavaScript, Node.js, Express.js, and MySQL.

---

## ⭐ Future Enhancements

- Wishlist
- Online Payment Gateway
- Admin Dashboard
- Product Reviews & Ratings
- Email Notifications
- Order Tracking
- Password Reset


---

## 📜 License

This project is developed for educational and internship purposes.
