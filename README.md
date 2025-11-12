<div align="center">
  <h1>VANSHICART</h1>
  <p><em>Empowering Seamless Commerce, Accelerating Growth Instantly</em></p>
</div>

***

<div align="center">

![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge&logo=express)
![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
<br>
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Redux](https://img.shields.io/badge/Redux-764ABC?style=for-the-badge&logo=redux&logoColor=white)
![Cloudinary](https://img.shields.io/badge/Cloudinary-3448C5?style=for-the-badge&logo=cloudinary&logoColor=white)
![Razorpay](https://img.shields.io/badge/Razorpay-0052FF?style=for-the-badge&logo=razorpay&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-626CD9?style=for-the-badge&logo=stripe&logoColor=white)
![npm](https://img.shields.io/badge/npm-CB3837?style=for-the-badge&logo=npm&logoColor=white)
![axios](https://img.shields.io/badge/Axios-5a29e4?style=for-the-badge&logo=axios&logoColor=white)

</div>

***

## 🚀 Project Overview

**VanshiCart** is a comprehensive, full-stack E-commerce project designed specifically for **Grocery Shopping**. It is built using the robust **MERN (MongoDB, Express, React, Node.js) stack**, providing a fast, scalable, and modern platform for online retail.

This project serves as a showcase of a complete MERN application, demonstrating full-stack development, database management, secure authentication, and integration with essential third-party services like payment gateways and media hosting.

***

## ✨ Key Features

* **🛒 Product Management:** Full CRUD (Create, Read, Update, Delete) operations for products, categories, and inventory.
* **🧑‍💻 User Authentication:** Secure sign-up/login system using **JWT (JSON Web Tokens)**.
* **💳 Seamless Payments:** Integrated payment gateways using **Razorpay** and **Stripe** for secure and easy transactions.
* **🖼️ Media Hosting:** Efficient image and asset management using **Cloudinary**.
* **🔍 Search & Filter:** Advanced features to filter products by category, price range, and search by name.
* **📦 Order Tracking:** Dedicated pages for users to view and track their order history.
* **⚙️ Admin Dashboard:** A separate interface for managing users, products, orders, and viewing sales analytics.

***

## 🛠️ Tech Stack & Dependencies

This project is proudly built with the following core technologies:

| Category | Technology | Description |
| :--- | :--- | :--- |
| **Frontend** | **React.js** | Used for building a dynamic and responsive user interface. |
| **State Management** | **Redux / Redux Toolkit** | Used for predictable state management across the application. |
| **Backend** | **Node.js** & **Express.js** | Provides the scalable server environment and RESTful API endpoints. |
| **Database** | **MongoDB** | A NoSQL database used for flexible and efficient data storage. |
| **Storage** | **Cloudinary** | Used for cloud-based image storage and delivery. |
| **Payments** | **Razorpay & Stripe** | Integrated payment solutions for handling online transactions. |

***

## ⚙️ Local Setup and Installation

Follow these steps to get the VanshiCart project running locally on your machine.

### Prerequisites

* Node.js (v18+) & npm
* MongoDB instance (Local or Atlas)

### 1. Clone the repository

```bash
git clone [https://github.com/jain-sumit1008/VanshiCart.git](https://github.com/jain-sumit1008/VanshiCart.git)
cd VanshiCart

MONGO_URI=your_mongodb_connection_string
JWT_SECRET=a_strong_secret_key
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
RAZORPAY_KEY_ID=your_razorpay_id
STRIPE_SECRET_KEY=your_stripe_secret

cd backend
npm install
npm start server(Check the Dependency of backend in json File)

cd ../frontend
npm install
npm run dev

✉️ Contact
For any questions or feedback, please reach out to the project maintainer:

Sumit Surana

GitHub: @jain-sumit1008

📁 Most Preffed VanshiCart Folder Structure
VanshiCart/
├── .github/                 # GitHub workflows (e.g., CI/CD)
├── backend/                 # 🌐 Node.js & Express API Server
│   ├── config/              # Database connection, environment setup
│   ├── controllers/         # Business logic for routes
│   ├── models/              # Mongoose schemas (e.g., User, Product, Order)
│   ├── middleware/          # Authentication/Error handling logic (e.g., JWT)
│   ├── routes/              # API endpoint definitions
│   ├── node_modules/
│   ├── .env                 # Environment variables (DB URI, Secrets)
│   ├── package.json
│   └── server.js            # Entry point for the backend
├── frontend/                # ⚛️ React User Interface
│   ├── public/              # Static files (index.html, manifest.json)
│   └── src/
│       ├── components/      # Reusable UI elements (e.g., Header, Footer, Cards)
│       ├── pages/           # Screen views for routes (e.g., HomePage, Cart, Checkout)
│       ├── redux/           # State management (Store, Slices for User, Products, etc.)
│       ├── utils/           # Helper functions
│       ├── assets/          # Local static assets (images, fonts)
│       ├── styles/          # Global styles or CSS modules
│       ├── App.js           # Main component file
│       └── index.js         # Root file for React DOM rendering
├── .gitignore
├── package.json             # Root-level package (optional, or for scripts)
└── README.md                # Project documentation
