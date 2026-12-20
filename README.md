 <div align="center">

<img src="https://api.iconify.design/lucide/shield-check.svg?color=%236366f1" width="32" height="32" alt="AuthFlow" />

# AuthFlow

**Secure Full-Stack Authentication Application**

A modern authentication system built with React and Node.js, featuring email verification, protected routes, and OTP-based password recovery.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white)](https://mongodb.com/)

</div>

---

## ✨ Features

- User registration and login.
- Email verification through verification links.
- JWT-based authentication.
- Protected routes.
- Secure logout.
- Forgot password with six-digit OTP.
- OTP verification with 10-minute expiry.
- Password reset functionality.
- Email delivery using Nodemailer and Handlebars.
- Responsive user interface.
- Toast notifications using Sonner.

## 🛠️ Tech Stack

| Category       | Technologies                     |
| -------------- | -------------------------------- |
| Frontend       | React 19, Vite 8, React Router   |
| Styling        | Tailwind CSS 4                   |
| UI Components  | shadcn/ui, Base UI, Lucide React |
| Notifications  | Sonner                           |
| HTTP Client    | Axios                            |
| Backend        | Node.js, Express 5               |
| Database       | MongoDB, Mongoose                |
| Authentication | JWT, bcryptjs                    |
| Validation     | Yup                              |
| Email          | Nodemailer, Handlebars           |

## 📁 Project Structure

```text
AuthFlow/
│
├── backend/
│   ├── controllers/
│   │   └── userController.js
│   ├── database/
│   │   └── db.js
│   ├── emailVerify/
│   │   ├── sendOtpMail.js
│   │   ├── template.hbs
│   │   └── verifyMail.js
│   ├── middleware/
│   │   └── isAuthenticated.js
│   ├── models/
│   │   ├── sessionModel.js
│   │   └── userModel.js
│   ├── routes/
│   │   └── userRoute.js
│   ├── validators/
│   │   └── userValidate.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   ├── Hero.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   ├── UserContext.jsx
│   │   │   ├── UserProvider.jsx
│   │   │   └── useUser.jsx
│   │   ├── lib/
│   │   │   └── utils.js
│   │   ├── pages/
│   │   │   ├── ChangePassword.jsx
│   │   │   ├── ForgotPassword.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── Verify.jsx
│   │   │   ├── VerifyEmail.jsx
│   │   │   └── VerifyOTP.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .gitignore
│   ├── components.json
│   ├── eslint.config.js
│   ├── index.html
│   ├── jsconfig.json
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js and npm
- MongoDB or MongoDB Atlas
- Gmail App Password for email delivery (if using Gmail SMTP)

### 1. Clone the Repository

```bash
git clone https://github.com/mg2658094-hub/AuthFlow.git

cd AuthFlow
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` directory:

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

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite, typically:

`http://localhost:5173`

## 🔗 API Endpoints

| Method | Endpoint                       | Description    |
| ------ | ------------------------------ | -------------- |
| POST   | `/user/register`               | Register user  |
| POST   | `/user/verify`                 | Verify email   |
| POST   | `/user/login`                  | User login     |
| POST   | `/user/logout`                 | User logout    |
| POST   | `/user/forgot-password`        | Request OTP    |
| POST   | `/user/verify-otp/:email`      | Verify OTP     |
| POST   | `/user/change-Password/:email` | Reset password |

## 👨‍💻 Author

**Manoj Kumar Giri**

- GitHub: [@mg2658094-hub](https://github.com/mg2658094-hub)
- Repository: [AuthFlow](https://github.com/mg2658094-hub/AuthFlow)

---

<div align="center">

**Designed & Developed by Manoj Kumar Giri.**

</div>
