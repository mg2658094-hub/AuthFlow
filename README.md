<div align="center">

<img src="https://api.iconify.design/lucide/shield-check.svg?color=%236366f1" width="26" height="26" alt="Shield check" /> AuthFlow

### Secure, full-stack authentication built with React and Node.js

A full-stack authentication application featuring email verification, protected routes, and OTP-based password recovery.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)

</div>

---

## Overview

**AuthFlow** is a full-stack authentication project with a React frontend and an Express/Node.js backend. It uses MongoDB for data storage and provides account registration, email verification, login, logout, and password recovery.

The frontend is built with React, Vite, Tailwind CSS, and reusable UI components. The backend uses Express, Mongoose, JWT, and Nodemailer to handle authentication-related operations.

## Features

- User registration with input validation.
- Email verification through a verification link.
- User login using credentials.
- JWT-based authentication.
- Protected frontend routes.
- User logout.
- Forgot-password workflow using a six-digit OTP.
- OTP verification with a ten-minute expiry.
- Password reset flow.
- Email delivery using Nodemailer and Handlebars templates.
- Responsive interface with reusable UI components.
- Toast notifications for user feedback.

## Tech Stack

| Area           | Technologies                     |
| -------------- | -------------------------------- |
| Frontend       | React 19, Vite 8, React Router   |
| Styling        | Tailwind CSS 4                   |
| UI components  | shadcn/ui, Base UI, Lucide React |
| Notifications  | Sonner                           |
| HTTP requests  | Axios                            |
| Backend        | Node.js, Express 5               |
| Database       | MongoDB, Mongoose                |
| Authentication | JSON Web Token (JWT), bcryptjs   |
| Validation     | Yup                              |
| Email          | Nodemailer, Handlebars           |

## Project Structure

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
│   │   └── userRoute.js
│   │
│   ├── validators/
│   │   └── userValidate.js
│   │
│   ├── .env                  # Create locally; do not commit
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   │   └── favicon.svg
│   │
│   ├── src/
│   │   ├── assets/
│   │   │   └── react.svg
│   │   │
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   │   ├── alert.jsx
│   │   │   │   ├── avatar.jsx
│   │   │   │   ├── badge.jsx
│   │   │   │   ├── button.jsx
│   │   │   │   ├── card.jsx
│   │   │   │   ├── dropdown-menu.jsx
│   │   │   │   ├── input.jsx
│   │   │   │   ├── label.jsx
│   │   │   │   └── sonner.jsx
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
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

> **Structure note:** This tree reflects the files and folders visible in the project screenshots. Generated dependencies (`node_modules`) and local secrets (`.env`) are intentionally excluded. If you add or rename files, update this section to keep it in sync.

## Getting Started

### Prerequisites

Install the following before running the project:

- [Node.js](https://nodejs.org/) and npm
- [MongoDB](https://www.mongodb.com/) database or a MongoDB Atlas connection
- A Gmail account with an app password, if using Gmail SMTP for email delivery

### 1. Clone the repository

```bash
git clone https://github.com/mg2658094-hub/AuthFlow.git
cd AuthFlow
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Configure backend environment variables

Create a `.env` file inside the `backend/` directory:

```env
PORT=8000
MONGO_URI=your_mongodb_connection_string
MAIL_USER=your_email@gmail.com
MAIL_PASS=your_gmail_app_password
SECRET_KEY=your_jwt_secret
FRONTEND_URL=http://localhost:5173
```

Replace the example values with your own credentials. Never commit `.env` or publish database credentials, email app passwords, or JWT secrets.

### 4. Start the backend

From the `backend/` directory, run:

```bash
npm run dev
```

If your backend `package.json` does not define a `dev` script, use the start script that is actually configured there (for example, `npm start`).

### 5. Install frontend dependencies

Open a second terminal at the project root:

```bash
cd frontend
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Vite will print the local development URL in the terminal. Open that URL in your browser (typically `http://localhost:5173`).

## API Reference

The backend mounts the user routes under the `/user` prefix.

| Method | Endpoint                       | Purpose                                     |
| ------ | ------------------------------ | ------------------------------------------- |
| POST   | `/user/register`               | Register a user                             |
| POST   | `/user/verify`                 | Verify the user's email                     |
| POST   | `/user/login`                  | Log in                                      |
| POST   | `/user/logout`                 | Log out (Bearer token required)             |
| POST   | `/user/forgot-password`        | Request a password-reset OTP                |
| POST   | `/user/verify-otp/:email`      | Verify the OTP                              |
| POST   | `/user/change-Password/:email` | Change the password after the recovery flow |

> **Endpoint note:** The password-change route is written with the same capitalization as the backend route currently defined in the project. Keep the frontend request URL and backend route path identical.

## Authentication Flow

1. A user submits the registration form.
2. The backend validates the submitted data and creates the account.
3. The user receives an email verification link.
4. After email verification, the user can log in.
5. Authenticated users can access protected frontend routes.
6. If a user forgets their password, they request an OTP by email.
7. The user submits the OTP for verification and continues to the password-change step.

## Security and Production Checklist

Before deploying AuthFlow:

- Set production values for all environment variables.
- Use a strong, unique JWT secret and rotate any credentials that may have been exposed.
- Keep `.env` files out of Git.
- Configure the frontend API base URL for the deployed backend; do not leave production requests pointing to `localhost`.
- Configure the backend CORS policy and `FRONTEND_URL` for the deployed frontend domain.
- Ensure the server independently enforces successful OTP verification before allowing a password reset. Do not rely only on frontend navigation or an email address in the request.
- Store OTPs securely, enforce expiry, and limit repeated verification attempts.
- Ensure the database connection is established successfully before accepting application requests.
- Use HTTPS in production.

## Author

**Manoj Kumar Giri**

- GitHub: [@mg2658094-hub](https://github.com/mg2658094-hub)
- Project: [AuthFlow](https://github.com/mg2658094-hub/AuthFlow)

---

<div align="center">

**Designed & Developed by Manoj Kumar Giri.**

</div>
