# 💊 Medicine Reminder Application

A full-stack web application that helps users manage their medicines and stay on track with their medication schedules.

## 🌐 Live Demo

- **Frontend:** https://medicine-reminder-application-1-iol3.onrender.com
- **Backend API:** https://medicine-reminder-application-ayw6.onrender.com

## ✨ Features

- User Signup and Login
- Add Medicine Details
- View Medicine List
- Update Medicine Information
- Delete Medicines
- Medicine Reminder Notifications
- MongoDB Database Integration
- Responsive User Interface

## 🛠️ Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML
- CSS
- Axios
- Vite

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- Bcrypt.js

**Deployment**
- Render
- MongoDB Atlas
- GitHub

## 📂 Project Structure

```text
Medicine-Reminder-Application/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── server.js
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── App.jsx
│       ├── Login.jsx
│       ├── Signup.jsx
│       └── api.js
│
└── README.md
```

## 🚀 Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/Vyshnavi-0409/Medicine-Reminder-Application.git
```

### 2. Backend Setup

```bash
cd backend
npm install
node server.js
```

Configure your MongoDB connection string in the backend `.env` file.

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

## 🔐 Environment Variables

Configure the following variable in `backend/.env`:

```env
MONGO_URI=your_mongodb_connection_string
```

Never upload `.env` files or database credentials to GitHub.

## 👩‍💻 Author

**Vyshnavi**

GitHub: https://github.com/Vyshnavi-0409

---

*Built with React, Node.js, Express.js and MongoDB.*
