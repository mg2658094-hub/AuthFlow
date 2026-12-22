<!-- <div align="center">

<img src="https://api.iconify.design/lucide/shield-check.svg?color=%234F46E5" width="56" height="56" alt="AuthFlow Logo" />

# AuthFlow

### A Secure & Modern Authentication Platform

A full-stack authentication application built with **React, Node.js, Express, and MongoDB**, featuring email verification, JWT-based authentication, protected routes, and OTP-powered password recovery.

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Node.js-Backend-339933?logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
</p>

**[Live Application](https://auth-flow-nine-mu.vercel.app/)**

**Frontend:** Vercel &nbsp;·&nbsp; **Backend:** Render &nbsp;·&nbsp; **Database:** MongoDB Atlas

</div>

---

## <img src="https://api.iconify.design/lucide/layout-dashboard.svg?color=%234F46E5" width="20" height="20" align="center" /> Overview

AuthFlow provides a complete account authentication workflow, from user registration and email verification to login and password recovery.

The application follows a client-server architecture, with a React-based frontend communicating with a REST API built using Node.js and Express. MongoDB manages user data, while JWT handles authentication and Resend provides email delivery.

## <img src="https://api.iconify.design/lucide/sparkles.svg?color=%234F46E5" width="20" height="20" align="center" /> Key Features

- **Account Registration:** Register users with username, email, and password.
- **Email Verification:** Verify user accounts through email-based verification links.
- **JWT Authentication:** Authenticate users using JSON Web Tokens and bcryptjs password hashing.
- **Protected Routes:** Restrict application access to authenticated users.
- **Session Management:** Handle authentication state and logout functionality.
- **Password Recovery:** Send six-digit OTP codes through email for password recovery.
- **OTP Validation:** Verify password-reset codes with a 10-minute validity period.
- **Password Update:** Allow users to set a new password after successful OTP verification.
- **Responsive Interface:** Build an adaptable user interface with Tailwind CSS and shadcn/ui.
- **Form Validation & Feedback:** Provide validation messages, loading states, and toast notifications.

## <img src="https://api.iconify.design/lucide/layers-3.svg?color=%234F46E5" width="20" height="20" align="center" /> Technology Stack

| Category          | Technologies                       |
| :---------------- | :--------------------------------- |
| Frontend          | React 19, Vite 8, JavaScript       |
| Routing           | React Router 7                     |
| Styling           | Tailwind CSS 4, shadcn/ui, Base UI |
| UI Icons          | Lucide React                       |
| API Communication | Axios                              |
| Notifications     | Sonner                             |
| Backend           | Node.js, Express 5                 |
| Database          | MongoDB, Mongoose                  |
| Authentication    | JWT, bcryptjs                      |
| Email Service     | Resend, Handlebars                 |
| Validation        | Yup                                |
| Deployment        | Vercel, Render                     |

## <img src="https://api.iconify.design/lucide/folder-tree.svg?color=%234F46E5" width="20" height="20" align="center" /> Project Structure

```text
AuthFlow/
│
├── backend/
│   ├── controllers/
│   ├── database/
│   ├── emailVerify/
│   │   ├── sendOtpMail.js
│   │   ├── template.hbs
│   │   └── verifyMail.js
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── validators/
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   ├── Hero.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   ├── lib/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   ├── vercel.json
│   └── vite.config.js
│
└── README.md
```

## <img src="https://api.iconify.design/lucide/git-branch.svg?color=%234F46E5" width="20" height="20" align="center" /> Authentication Workflow

The application supports the following authentication flows:

### <img src="https://api.iconify.design/lucide/user-plus.svg?color=%234F46E5" width="17" height="17" align="center" /> Registration and Verification

1. User submits registration details.
2. Backend validates the submitted information and creates the account.
3. A verification email is sent to the registered address.
4. User follows the verification link to verify the account.

### <img src="https://api.iconify.design/lucide/shield-check.svg?color=%234F46E5" width="17" height="17" align="center" /> Login and Protected Access

1. User submits email and password.
2. Backend validates credentials.
3. JWT is issued after successful authentication.
4. Protected routes allow access to authenticated users.

### <img src="https://api.iconify.design/lucide/key-round.svg?color=%234F46E5" width="17" height="17" align="center" /> Password Recovery

1. User requests a password-reset OTP.
2. An OTP is delivered through email.
3. User submits the OTP for verification.
4. After successful verification, the user can update their password.

## <img src="https://api.iconify.design/lucide/network.svg?color=%234F46E5" width="20" height="20" align="center" /> API Reference

All authentication endpoints use `/user` as the base route.

| Method | Endpoint                       | Description                       |
| :----- | :----------------------------- | :-------------------------------- |
| `POST` | `/user/register`               | Register a new user               |
| `POST` | `/user/verify`                 | Verify email using a Bearer token |
| `POST` | `/user/login`                  | Authenticate a user               |
| `POST` | `/user/logout`                 | Log out the authenticated user    |
| `POST` | `/user/forgot-password`        | Request a password-reset OTP      |
| `POST` | `/user/verify-otp/:email`      | Verify the password-reset OTP     |
| `POST` | `/user/change-Password/:email` | Update the account password       |

## <img src="https://api.iconify.design/lucide/terminal-square.svg?color=%234F46E5" width="20" height="20" align="center" /> Getting Started

### <img src="https://api.iconify.design/lucide/list-checks.svg?color=%234F46E5" width="17" height="17" align="center" /> Prerequisites

- Node.js and npm
- MongoDB Atlas account or a local MongoDB instance
- Resend account and API key

### 1. <img src="https://api.iconify.design/lucide/download.svg?color=%234F46E5" width="17" height="17" align="center" /> Clone the Repository

```bash
git clone https://github.com/mg2658094-hub/AuthFlow.git
cd AuthFlow
```

### 2. <img src="https://api.iconify.design/lucide/server.svg?color=%234F46E5" width="17" height="17" align="center" /> Backend Setup

Navigate to the backend directory and install dependencies:

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` directory:

```env
PORT=8000
MONGO_URI=your_mongodb_connection_string
SECRET_KEY=your_jwt_secret
RESEND_API_KEY=your_resend_api_key
MAIL_FROM=your_verified_sender_address
FRONTEND_URL=http://localhost:5173
```

Start the backend development server:

```bash
npm run dev
```

Backend runs at `http://localhost:8000`.

### 3. <img src="https://api.iconify.design/lucide/panel-top.svg?color=%234F46E5" width="17" height="17" align="center" /> Frontend Setup

Open another terminal from the project root:

```bash
cd frontend
npm install
```

Create a `.env` file inside the `frontend` directory:

```env
VITE_API_URL=http://localhost:8000
```

Start the frontend development server:

```bash
npm run dev
```

Frontend runs at `http://localhost:5173`.

> **Environment Security:** Keep environment files and sensitive credentials private. Never commit API keys, database credentials, or JWT secrets to the repository.

## <img src="https://api.iconify.design/lucide/cloud-upload.svg?color=%234F46E5" width="20" height="20" align="center" /> Production Deployment

AuthFlow is deployed using separate platforms for the frontend and backend.

| Service  | Platform | Deployment URL                                                 |
| :------- | :------- | :------------------------------------------------------------- |
| Frontend | Vercel   | [View Live Application](https://auth-flow-nine-mu.vercel.app/) |
| Backend  | Render   | [View Backend API](https://authflow-bgfc.onrender.com/)        |

### <img src="https://api.iconify.design/lucide/settings-2.svg?color=%234F46E5" width="17" height="17" align="center" /> Deployment Configuration

- **Frontend — Vercel:** Hosts the production React application.
- **Backend — Render:** Runs the Express API and processes authentication requests.
- **Database — MongoDB Atlas:** Stores application and user data.
- **Environment Configuration:** Production API URLs and sensitive environment variables are configured through the respective hosting platforms.

## <img src="https://api.iconify.design/lucide/user-round.svg?color=%234F46E5" width="20" height="20" align="center" /> Author

**Manoj Kumar Giri**

<p>
  <a href="https://github.com/mg2658094-hub">
    <img src="https://img.shields.io/badge/GitHub-mg2658094--hub-181717?logo=github&logoColor=white" alt="GitHub Profile" />
  </a>
</p>

---

<div align="center">

<img src="https://api.iconify.design/lucide/shield-check.svg?color=%234F46E5" width="28" height="28" alt="AuthFlow" />

**AuthFlow — Secure. Simple. Reliable.**

Designed & Developed by Manoj Kumar Giri.

</div> -->

<div align="center">

<img src="https://api.iconify.design/lucide/shield-check.svg?color=%234F46E5" width="48" height="48" alt="AuthFlow Logo" />

<h1>AuthFlow</h1>

### A Secure & Modern Authentication Platform

A full-stack authentication application built with React, Node.js, Express, and MongoDB, featuring email verification, JWT-based authentication, protected routes, and OTP-powered password recovery.

<br/>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express-5-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
</p>

<br/>

<a href="https://auth-flow-nine-mu.vercel.app/">
  <img src="https://img.shields.io/badge/🚀_Live_Application-4F46E5?style=for-the-badge" alt="Live Application" />
</a>

<br/><br/>

**Frontend:** Vercel · **Backend:** Render · **Database:** MongoDB Atlas

</div>

---

## Overview

AuthFlow provides a complete account authentication workflow, from user registration and email verification to login and password recovery.

The application follows a client-server architecture, with a React-based frontend communicating with a REST API built using Node.js and Express. MongoDB manages user data, while JWT handles authentication and Resend provides email delivery.

## Key Features

- 👤 **Account Registration:** Register users with username, email, and password.
- 📧 **Email Verification:** Verify user accounts through email-based verification links.
- 🔐 **JWT Authentication:** Secure authentication using JSON Web Tokens.
- 🔒 **Password Hashing:** Protect user passwords using bcryptjs.
- 🛡️ **Protected Routes:** Restrict access to authenticated users.
- 🚪 **Session Management:** Manage user authentication and logout.
- 🔑 **Password Recovery:** Reset forgotten passwords using email-based OTP verification.
- 🔢 **OTP Validation:** Validate six-digit OTPs with a 10-minute validity period.
- 🔄 **Password Update:** Allow users to securely set a new password.
- 📱 **Responsive Interface:** Responsive UI built with Tailwind CSS and shadcn/ui.
- ✅ **Form Validation & Feedback:** Validate user input and display notifications.

## Technology Stack

| Category          | Technologies                       |
| ----------------- | ---------------------------------- |
| Frontend          | React 19, Vite 8, JavaScript       |
| Routing           | React Router 7                     |
| Styling           | Tailwind CSS 4, shadcn/ui, Base UI |
| UI Icons          | Lucide React                       |
| API Communication | Axios                              |
| Notifications     | Sonner                             |
| Backend           | Node.js, Express 5                 |
| Database          | MongoDB, Mongoose                  |
| Authentication    | JWT, bcryptjs                      |
| Email Service     | Resend, Handlebars                 |
| Validation        | Yup                                |
| Deployment        | Vercel, Render                     |

## Project Structure

```text
AuthFlow/
│
├── backend/
│   ├── controllers/
│   ├── database/
│   ├── emailVerify/
│   │   ├── sendOtpMail.js
│   │   ├── template.hbs
│   │   └── verifyMail.js
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── validators/
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   ├── Hero.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   ├── lib/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   ├── vercel.json
│   └── vite.config.js
│
└── README.md
```

## Authentication Workflow

### 1. User Registration

- Users submit their username, email, and password.
- The backend validates the submitted information.
- User details are stored in MongoDB.
- A verification email is sent to the registered email address.
- Users verify their accounts through the email verification link.

### 2. User Login

- Users enter their registered email and password.
- The backend validates the credentials.
- A JWT token is generated after successful authentication.
- Protected routes become accessible to authenticated users.

### 3. Password Recovery

- Users request a password reset using their registered email.
- A six-digit OTP is sent to their email address.
- Users submit the OTP for verification.
- The OTP is valid for 10 minutes.
- After successful verification, users can update their password.

## API Endpoints

| Method | Endpoint                       | Description                       |
| ------ | ------------------------------ | --------------------------------- |
| POST   | `/user/register`               | Register a new user               |
| POST   | `/user/verify`                 | Verify email using a Bearer token |
| POST   | `/user/login`                  | Authenticate a user               |
| POST   | `/user/logout`                 | Log out a user                    |
| POST   | `/user/forgot-password`        | Request password reset OTP        |
| POST   | `/user/verify-otp/:email`      | Verify password reset OTP         |
| POST   | `/user/change-Password/:email` | Update password                   |

## Getting Started

Follow these steps to run AuthFlow locally.

### Prerequisites

Make sure you have the following installed:

- Node.js and npm
- MongoDB Atlas account or local MongoDB installation
- Resend account and API key

### 1. Clone the Repository

```bash
git clone https://github.com/mg2658094-hub/AuthFlow.git
```

```bash
cd AuthFlow
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `backend` directory:

```env
PORT=8000
MONGO_URI=your_mongodb_connection_string
SECRET_KEY=your_jwt_secret
RESEND_API_KEY=your_resend_api_key
MAIL_FROM=your_verified_sender_address
FRONTEND_URL=http://localhost:5173
```

Start the backend server:

```bash
npm run dev
```

Backend runs at:

```text
http://localhost:8000
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `frontend` directory:

```env
VITE_API_URL=http://localhost:8000
```

Start the frontend development server:

```bash
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

**Note:** Keep your environment variables and secret keys private. Never commit `.env` files to GitHub.

## Deployment

AuthFlow is deployed using Vercel for the frontend and Render for the backend.

| Component | Platform      | Deployment                                                     |
| --------- | ------------- | -------------------------------------------------------------- |
| Frontend  | Vercel        | [View Live Application](https://auth-flow-nine-mu.vercel.app/) |
| Backend   | Render        | [View Backend](https://authflow-bgfc.onrender.com/)            |
| Database  | MongoDB Atlas | Cloud Database                                                 |

### Live Application

The frontend is deployed on Vercel and communicates with the backend REST API hosted on Render.

MongoDB Atlas is used to store application data, while the required environment variables are configured on the respective deployment platforms.

**Live URL:** https://auth-flow-nine-mu.vercel.app/

---

## Author

<div align="center">

**Manoj Kumar Giri**

<a href="https://github.com/mg2658094-hub">
  <img src="https://img.shields.io/badge/GitHub-mg2658094--hub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Profile" />
</a>

<br/><br/>

<img src="https://api.iconify.design/lucide/shield-check.svg?color=%234F46E5" width="24" height="24" alt="AuthFlow Logo" />

**AuthFlow — Secure. Simple. Reliable.**

Designed & Developed by Manoj Kumar Giri.

</div>
