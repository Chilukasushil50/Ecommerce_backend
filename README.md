E-commerce Backend API

This is a production-grade E-commerce backend API built with Node.js, Express.js, MySQL, and Sequelize ORM.
It provides features like authentication, role-based access (Admin, Seller, User), product catalog management, cart/wishlist, orders, reviews, notifications, settlements, and analytics (e.g., best sellers).

🚀 Features

👤 Authentication & Authorization

JWT-based authentication (with bcrypt password hashing)

Role-based access (Admin, Seller, User)

📦 Product & Catalog Management

Categories, Subcategories, and Products

Variants (size, color, additional price)

Image upload with Multer

🛍️ User Features

Cart & Wishlist management

Place and track orders

Add reviews and ratings

Receive notifications

🧑‍💼 Seller Features

Manage own products and variants

Track orders related to their products

Settlement system for payments

🛠️ Admin Features

Manage all users, sellers, and products

View analytics (best sellers, stock, revenue)

Dashboard endpoints with pagination, search, and filtering

⚙️ Tech Stack

Backend: Node.js, Express.js

Database: MySQL with Sequelize ORM

Authentication: JWT + bcrypt

File Uploads: Multer

Other: Helmet, Compression, CORS
