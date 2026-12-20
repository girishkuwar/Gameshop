# GameShop 🎮

[![React](https://img.shields.io/badge/React-%5E18.2.0-blue?logo=react)](https://reactjs.org/)
[![Supabase](https://img.shields.io/badge/Supabase-Backend-green?logo=supabase)](https://supabase.com/)
[![Netlify Status](https://api.netlify.com/api/v1/badges/96c56e1d-9d99-4842-9327-65965db053fa/deploy-status)](https://app.netlify.com/projects/gameshop-gk/deploys)
[![Status](https://img.shields.io/badge/Status-In_Progress-orange)]()

GameShop is a web-based platform for browsing and buying video games. Built with **React** and **Supabase**, it offers a seamless experience with user authentication, game listings, and admin controls.

---

## 🚀 Features

- 🔐 User Authentication (Supabase)
- 🛍️ Game Listings with Categories
- 📄 Game Detail Pages
- 📦 Order History Tracking
- 🛠️ Admin Dashboard for Game Management

## 🛠 Tech Stack

- **Frontend**: React, HTML, CSS
- **Backend**: Supabase (PostgreSQL, Auth)
- **Deployment**: Vercel / Netlify

## 📦 Installation

1. **Clone the Repository**
   ```bash
   git clone https://github.com/yourusername/gameshop.git
   cd gameshop
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Set up Environment Variables**

   Create a `.env` file in the root directory and add your Supabase credentials:

   ```
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Start the Development Server**
   ```bash
   npm start
   ```

5. Visit `http://localhost:3000` to run the app locally.

## 📷 Screenshots

![Gameshop](https://i.postimg.cc/NMddPb2j/image.png)

## 🙌 Contributing

Contributions are welcome! If you'd like to improve the project:

1. Fork the repo
2. Create a new branch (`git checkout -b feature-name`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature-name`)
5. Create a Pull Request

## Supabase Database Status

The Supabase backend has been inactive for 90+ days and may no longer be available.  
To use the project fully, a new Supabase setup and data import might be needed.


## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

# Documentation

## Table of Contents

1. [Features](#-features)
2. [Setup](#-setup)
3. [Architecture](#-architecture)
4. [Routes](#-routes)
5. [Supabase](#-supabase)
6. [Admin Workflows](#-admin-workflows)
7. [Deployment](#-deployment)
8. [Limitations](#-limitations)

## 🛠️ Setup

To set up the project locally, follow these steps:

1. **Clone the Repository**: `git clone https://github.com/yourusername/gameshop.git`
2. **Navigate to the Directory**: `cd gameshop`
3. **Install Dependencies**: `npm install`
4. **Set up Environment Variables**: Create a `.env` file and add your Supabase credentials:
   ```
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```
5. **Start the Development Server**: `npm start`
6. **Access the App**: Open `http://localhost:3000` in your browser.

## 🏗️ Architecture

The project is structured as follows:

- **Frontend**: Built with React, the frontend is responsible for the user interface and user experience.
- **Backend**: Supabase serves as the backend, providing authentication and database services.
- **Deployment**: The app is deployed on Vercel / Netlify for seamless access.

## 🌐 Routes

The application has the following routes:

- `/`: Home page displaying game categories and featured games.
- `/login`: User login page.
- `/register`: User registration page.
- `/games`: Browse all games.
- `/games/:id`: View game details.
- `/cart`: View and manage shopping cart.
- `/checkout`: Checkout page for order placement.
- `/admin`: Admin dashboard for managing games and orders.

## Supabase

Supabase is used for the backend, providing a PostgreSQL database and authentication services. The Supabase setup includes:

- **Database**: Stores user data, game information, and order history.
- **Auth**: Manages user authentication and authorization.

## Admin Workflows

Admin users have access to a dedicated dashboard to manage the platform. Admin workflows include:

- **Managing Games**: Add, edit, or remove games from the platform.
- **Managing Orders**: View and update order statuses.
- **User Management**: View and manage registered users.

## Deployment

The application is deployed on Vercel / Netlify. The deployment process involves:

1. Pushing code changes to the main branch.
2. The deployment platform automatically builds and deploys the application.
3. The live site is updated with the latest changes.

## Limitations

The current version of the project has some limitations:

- The Supabase backend has been inactive for 90+ days and may require a new setup.
- Some features are still in progress and may not be fully functional.
- The project is optimized for modern browsers; older browsers may not be supported.

---

For any questions or issues, feel free to open an issue on the GitHub repository or contact the project maintainer.
