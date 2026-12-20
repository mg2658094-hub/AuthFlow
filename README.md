<div align="center">

# 🔐 AuthFlow

**A modern full-stack authentication application built with React and Node.js.**

Secure account access with email verification, OTP-based password recovery, and a clean responsive interface.

</div>

## ✨ Features

| Feature | Description |
|---|---|
| 📝 Sign up | Create an account with validated user details |
| ✉️ Email verification | Verify accounts through an email link |
| 🔑 Login | Authenticate users with JWT |
| 🛡️ Protected routes | Restrict access to authenticated pages |
| 🔢 Forgot password | Request a six-digit OTP by email |
| 🔄 OTP verification | Verify the OTP before resetting a password |
| 🚪 Logout | End the authenticated session |
| 📱 Responsive UI | Interface designed for different screen sizes |

## 🧰 Tech Stack

**Frontend**
- React 19, Vite 8, React Router 7
- Tailwind CSS 4, shadcn/ui, Base UI
- Axios, Lucide React, Sonner

**Backend**
- Node.js, Express 5
- MongoDB, Mongoose
- JWT, bcryptjs
- Nodemailer, Handlebars
- Yup validation

## 📁 Project Structure

```text
AuthFlow/
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── templates/
│   └── ...
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── ...
│   └── ...
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js and npm
- MongoDB connection string
- Gmail account with an App Password (for email delivery)

### 1. Clone the repository

```bash
git clone https://github.com/mg2658094-hub/AuthFlow.git
cd AuthFlow
```

### 2. Configure the backend

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/`:

```env
PORT=8000
MONGO_URI=your_mongodb_connection_string
MAIL_USER=your_email@gmail.com
MAIL_PASS=your_gmail_app_password
SECRET_KEY=your_jwt_secret
FRONTEND_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

### 3. Configure the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## 🔌 API Endpoints

All endpoints use the `/user` base path.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/user/register` | Register a new user |
| POST | `/user/verify` | Verify email address |
| POST | `/user/login` | Log in |
| POST | `/user/logout` | Log out |
| POST | `/user/forgot-password` | Request password-reset OTP |
| POST | `/user/verify-otp/:email` | Verify OTP |
| POST | `/user/change-Password/:email` | Change password |

> **Note:** The password-change endpoint currently uses a capital `P` in `Password`. Make sure the frontend request URL matches the backend route exactly.

## 🔐 Security Notes

- Keep `.env` files private and never commit credentials.
- Use strong, unique secrets for JWT signing.
- Configure production frontend and backend URLs before deployment.
- For production, enforce server-side authorization for the complete password-reset flow, including proof that the OTP was successfully verified.

## 📌 Deployment

Before deploying:

1. Set production environment variables on your hosting platform.
2. Update frontend API requests to use a configurable environment variable instead of `http://localhost:8000`.
3. Configure MongoDB network access and allowed frontend origins.
4. Confirm email delivery works in the production environment.
5. Test registration, verification, login, logout, and password reset end to end.

## 👨‍💻 Author

**Manoj Kumar Giri**

- GitHub: [@mg2658094-hub](https://github.com/mg2658094-hub)

---

<div align="center">

Made with ❤️ by Manoj Kumar Giri

</div>
