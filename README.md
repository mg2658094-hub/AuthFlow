# ✨ AuthFlow

### 🔐 Secure Authentication Made Simple

A full-stack authentication application built with **React, Node.js, Express, and MongoDB**.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

---

## 🚀 Overview

AuthFlow is a full-stack authentication project designed to provide a secure and simple account experience with email verification and password recovery.

The frontend is built with React and Tailwind CSS, while the backend uses Express, MongoDB, and JWT-based authentication.

## ⭐ Key Features

| Feature               | Description                                                   |
| --------------------- | ------------------------------------------------------------- |
| 📝 User Registration  | Create an account with username, email, and password.         |
| 📧 Email Verification | Verify a new account through an email link.                   |
| 🔑 Secure Login       | Authenticate users using bcrypt password comparison and JWTs. |
| 🛡️ Protected Routes   | Restrict the home page to signed-in users.                    |
| 🚪 Logout             | End the current session and clear the frontend access token.  |
| 🔄 Forgot Password    | Request a six-digit password-reset OTP by email.              |
| 🔢 OTP Verification   | Verify the OTP with a 10-minute validity period.              |
| 🔒 Password Reset     | Set a new password after the OTP flow.                        |
| 🎨 Responsive UI      | Responsive interface using Tailwind CSS and shadcn/ui.        |
| 🔔 User Feedback      | Loading states, validation messages, and toast notifications. |

## 🧰 Technology Stack

### Frontend

- React 19 and Vite 8
- React Router 7
- Tailwind CSS 4
- shadcn/ui and Base UI
- Lucide React
- Axios and Sonner

### Backend

- Node.js and Express 5
- MongoDB and Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Resend and Handlebars
- Yup validation

## 📁 Project Structure

```text
AuthFlow/
│
├── backend/
│   ├── controllers/
│   │   └── userController.js
│   │
│   ├── database/
│   │   └── db.js
│   │
│   ├── emailVerify/
│   │   ├── sendOtpMail.js
│   │   ├── template.hbs
│   │   └── verifyMail.js
│   │
│   ├── middleware/
│   │   └── isAuthenticated.js
│   │
│   ├── models/
│   │   ├── sessionModel.js
│   │   └── userModel.js
│   │
│   ├── routes/
│   ├── validators/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   │   └── react.svg
│   │   │
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   │   ├── badge.jsx
│   │   │   │   ├── button.jsx
│   │   │   │   ├── card.jsx
│   │   │   │   ├── dropdown-menu.jsx
│   │   │   │   ├── input.jsx
│   │   │   │   ├── label.jsx
│   │   │   │   └── sonner.jsx
│   │   │   │
│   │   │   ├── Hero.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   │
│   │   ├── context/
│   │   │   ├── UserContext.jsx
│   │   │   ├── UserProvider.jsx
│   │   │   └── useUser.jsx
│   │   │
│   │   ├── lib/
│   │   │   └── utils.js
│   │   │
│   │   ├── pages/
│   │   │   ├── ChangePassword.jsx
│   │   │   ├── ForgotPassword.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── Verify.jsx
│   │   │   ├── VerifyEmail.jsx
│   │   │   └── VerifyOTP.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── .gitignore
│   ├── components.json
│   ├── eslint.config.js
│   ├── index.html
│   ├── jsconfig.json
│   ├── package-lock.json
│   ├── package.json
│   ├── vercel.json
│   └── vite.config.js
│
└── README.md
```

## ⚙️ Getting Started

### 📌 Prerequisites

- Node.js and npm
- MongoDB Atlas account or a MongoDB instance
- Resend API key for email delivery

### 1️⃣ Clone the repository

```bash
git clone https://github.com/mg2658094-hub/AuthFlow.git
cd AuthFlow
```

### 2️⃣ Install backend dependencies

```bash
cd backend
npm install
```

### 3️⃣ Configure backend environment

Create a `.env` file inside the `backend/` directory:

```env
PORT=8000
MONGO_URI=your_mongodb_connection_string
SECRET_KEY=your_long_random_jwt_secret
RESEND_API_KEY=your_resend_api_key
MAIL_FROM=your_verified_sender_address
FRONTEND_URL=https://auth-flow-nine-mu.vercel.app
```

Replace the example values with your own credentials.

> ⚠️ **Important:** Keep `.env` private. Never upload real credentials, API keys, or JWT secrets to GitHub.

### 4️⃣ Start the backend

Run from the `backend/` directory:

```bash
npm run dev
```

Backend default address: `http://localhost:8000`

### 5️⃣ Install and start the frontend

Open a second terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

Create a `.env` file inside the `frontend/` directory:

```env
VITE_API_URL=https://authflow-bgfc.onrender.com
```

Frontend default address: `http://localhost:5173`

## 🔌 API Reference

All API routes use the `/user` base path.

| Method | Endpoint                       | Description                       |
| ------ | ------------------------------ | --------------------------------- |
| POST   | `/user/register`               | Register a new user               |
| POST   | `/user/verify`                 | Verify email using a Bearer token |
| POST   | `/user/login`                  | Authenticate a user               |
| POST   | `/user/logout`                 | Log out                           |
| POST   | `/user/forgot-password`        | Request a password-reset OTP      |
| POST   | `/user/verify-otp/:email`      | Verify the OTP                    |
| POST   | `/user/change-Password/:email` | Update the account password       |

## ☁️ Deployment

AuthFlow is deployed using **Render** for the backend and **Vercel** for the frontend.

| Component | Platform | Deployment                                                     |
| --------- | -------- | -------------------------------------------------------------- |
| Frontend  | Vercel   | [View Live Application](https://auth-flow-nine-mu.vercel.app/) |
| Backend   | Render   | [View Backend API](https://authflow-bgfc.onrender.com/)        |

### Deployment Configuration

- **Frontend (Vercel):** Hosts the React application and handles the user interface.
- **Backend (Render):** Hosts the Node.js and Express API, handles authentication requests, and connects to MongoDB.
- **Environment Variables:** Production API URLs and sensitive credentials are configured through the respective hosting platform settings.

## 👨‍💻 Author

**Manoj Kumar Giri**

[![GitHub](https://img.shields.io/badge/GitHub-mg2658094--hub-181717?logo=github)](https://github.com/mg2658094-hub)

---

<div align="center">

⭐ **AuthFlow — Secure. Simple. Reliable.**

_Designed & Developed by Manoj Kumar Giri._

</div>
