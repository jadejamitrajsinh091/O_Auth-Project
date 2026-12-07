# 🔐 Google OAuth 2.0 Authentication Project

A Google OAuth 2.0 Authentication System built using Node.js, Express.js, Passport.js, MongoDB, and EJS.

This project allows users to securely log in using their Google Account. It uses Passport.js for Google authentication, Express Session to manage login sessions, and MongoDB to store user information.

---


## 🔗 Project Live Link

<a href="https://o-auth-project-1.onrender.com/" target="_blank">🚀 View Live</a>

---

## ✨ Features

- 🔐 Google OAuth 2.0 Authentication
- 🌐 Login with Google Account
- 👤 User Profile Page
- 🗄️ MongoDB Database Integration
- 🔑 Passport.js Authentication
- 🍪 Session-Based Authentication
- 🚪 User Logout Functionality
- 🛡️ Protected Profile Route
- 🎨 EJS Template Rendering
- ⚡ Express.js Server
- 🔄 Existing User Recognition
- 📝 Automatic User Registration

---

## 🛠️ Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- Passport.js
- Google OAuth 2.0
- EJS
- Express Session
- dotenv
- HTML
- CSS
- JavaScript

---

## 🔑 Authentication Flow

1. User opens the application.
2. User navigates to the login page.
3. User clicks on Login with Google.
4. Passport.js redirects the user to Google authentication.
5. Google verifies the user's account.
6. Google redirects the user back to the application.
7. The application checks whether the user already exists in MongoDB.
8. If the user is new, the application creates a new user record.
9. If the user already exists, the existing account is used.
10. Passport.js creates the authenticated session.
11. User is redirected to the profile page.

---

## 📁 Project Structure

O_Auth-Project/
│
├── config/
│   ├── db.js
│   └── passport.js
│
├── middleware/
│   ├── checkAuth.js
│   └── HttpError.js
│
├── model/
│   └── user.model.js
│
├── routes/
│   ├── auth.route.js
│   └── profile.route.js
│
├── views/
│   ├── home.ejs
│   ├── login.ejs
│   └── profile.ejs
│
├── server.js
├── package.json
├── package-lock.json
├── .env
└── README.md

---

## ⚙️ Installation & Setup

### 1. Clone the Repository

git clone https://github.com/jadejamitrajsinh091/O_Auth-Project.git

### 2. Go to Project Folder

cd O_Auth-Project

### 3. Install Dependencies

npm install

### 4. Create .env File

Add the following environment variables:

MONGO_URI=your_mongodb_connection_string
CLIENT_ID=your_google_client_id
CLIENT_SECRET=your_google_client_secret
CALLBACK_URL=http://localhost:6600/auth/google/redirect
SESSION_SECRET=your_session_secret
PORT=6600

### 5. Configure Google OAuth

Create Google OAuth credentials and configure the authorized redirect URI to match your CALLBACK_URL.

### 6. Start the Development Server

npm run dev

### 7. Start the Production Server

npm start

### 8. Open in Browser

http://localhost:6600

---

## 🌐 Application Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | / | Home Page |
| GET | /auth/login | Login Page |
| GET | /auth/google/login | Start Google Authentication |
| GET | /auth/google/redirect | Google Authentication Callback |
| GET | /auth/logout | Logout User |
| GET | /profile | User Profile Page |

---

## 🗄️ Database Structure

The application uses MongoDB with Mongoose.

User information includes:

- Name
- Email
- Google ID
- Created At
- Updated At

---

## 🔐 Authentication & Security

- Passport.js handles Google OAuth authentication.
- Express Session maintains authenticated user sessions.
- Passport serializeUser and deserializeUser manage session user information.
- Protected profile routes use authentication middleware.
- MongoDB stores registered user information.

---

## 📦 Dependencies

- express
- mongoose
- passport
- passport-google-oauth20
- express-session
- ejs
- dotenv
- nodemon

---

## 🎯 Learning Concepts

This project demonstrates:

- Node.js Application Setup
- Express.js Routing
- Google OAuth 2.0
- Passport.js Authentication
- Google Login Integration
- MongoDB Database Connection
- Mongoose Schema & Model
- Session Management
- User Authentication
- Protected Routes
- Middleware Implementation
- EJS Template Engine
- Environment Variables

---

## 💡 How It Works

The application uses Google OAuth 2.0 to authenticate users without requiring them to create a separate password for this application.

Passport.js handles the Google authentication process. Once authentication succeeds, the application checks the user's Google ID in MongoDB.

If the user is new, their name, email, and Google ID are stored in the database. Existing users are recognized and logged in.

Express Session maintains the login session, and authenticated users can access their profile page.

---

## 👨‍💻 Author

Mitrajsinh Jadeja

---

## 📌 Note

This project was created for learning and practicing:

Node.js + Express.js + MongoDB + Mongoose + Passport.js + Google OAuth 2.0 + Authentication
