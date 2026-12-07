# 🚀 CipherDrop

> **A secure, real-time file sharing platform built with the MERN stack.**

CipherDrop enables users to securely exchange files with trusted friends using JWT authentication, one-time download links, and real-time notifications powered by Socket.IO.

---

## ✨ Features

* 🔐 Secure JWT Authentication
* 👥 Friend Request & Approval System
* 📤 Upload and Share Files with Friends
* ⚡ Real-time Incoming File Notifications
* ⏳ Automatic File Expiry (60 seconds)
* 🗑️ Automatic Cleanup using Cron Jobs
* 📂 File Management Dashboard
* 👤 Receiver-only File Access
* 📱 Responsive User Interface

---

## 🖼️ Preview

> Add screenshots or GIFs here.

```
📸 Home Page

📸 Upload Dashboard

📸 Friends Panel

📸 Files Dashboard
```

---

# 🛠️ Tech Stack

## Frontend

* React
* Vite
* Tailwind CSS
* Lucide React
* Socket.IO Client

## Backend

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* JWT Authentication
* bcrypt.js
* Multer
* Socket.IO
* node-cron

---

# 📁 Project Structure

```text
CipherDrop/
│
├── backend/
│   ├── db/
│   ├── lib/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── utils/
│   └── app.js
│
├── frontend/
│   ├── src/
│   ├── components/
│   ├── pages/
│   ├── hooks/
│   ├── services/
│   └── App.jsx
│
└── README.md
```

---

# 🔒 Authentication Flow

```text
User Login
      │
      ▼
JWT Generated
      │
      ▼
Stored on Frontend
      │
      ▼
Protected API Requests
      │
      ▼
JWT Verification Middleware
```

---

# 📤 File Sharing Flow

```text
Sender
   │
   ▼
Upload File
   │
   ▼
Backend Stores File
   │
   ▼
Generate Secure Token
   │
   ▼
Socket.IO Notification
   │
   ▼
Receiver
   │
   ▼
One-Time Download
   │
   ▼
File Expires Automatically
```

---

# ⚡ Real-Time Communication

CipherDrop uses **Socket.IO** to provide instant notifications whenever a friend sends a file.

Features include:

* User Presence Tracking
* Online Friends
* Instant File Notifications
* Multiple Active Sessions

---

# 🗄️ Database Models

## User

```text
email
password
```

## Friend

```text
requestor
recipient
status
```

## File

```text
filename
filePath
size
sender
receiver
shareToken
expiresAt
uploadDate
```

---

# 🚀 Getting Started

## Clone the Repository

```bash
git clone https://github.com/your-username/cipherdrop.git
cd cipherdrop
```

---

## Backend Setup

```bash
cd backend

npm install
```

Create a `.env` file

```env
PORT=5000

MONGO_URL=your_mongodb_connection_string

JWT_SECRET=your_secret_key

BASE_URL=http://localhost:5000
```

Start Backend

```bash
npm run dev
```

---

## Frontend Setup

```bash
cd frontend

npm install
```

Run

```bash
npm run dev
```

---

# 🌐 Environment Variables

```env
PORT=

MONGO_URL=

JWT_SECRET=

BASE_URL=
```

---

# 📡 API Endpoints

## Authentication

| Method | Endpoint             |
| ------ | -------------------- |
| POST   | `/api/auth/register` |
| POST   | `/api/auth/login`    |

---

## Friends

| Method | Endpoint                  |
| ------ | ------------------------- |
| POST   | `/api/friends/post`       |
| POST   | `/api/friends/accept/:id` |
| GET    | `/api/friends`            |
| GET    | `/api/friends/requests`   |
| GET    | `/api/friends/active`     |

---

## Files

| Method | Endpoint            |
| ------ | ------------------- |
| POST   | `/api/upload`       |
| GET    | `/api/share/:token` |
| GET    | `/api/my-files`     |
| DELETE | `/api/file/:id`     |

---

# 🔐 Security Features

* JWT Authentication
* Password Hashing using bcrypt
* Protected Routes
* Receiver-only Downloads
* Secure Random Share Tokens
* SHA-256 Token Hashing
* Temporary Download Links
* Automatic File Cleanup

---

# 📈 Future Improvements

* Cloud Storage Integration
* Drag & Drop Multiple Files
* File Preview
* Download History
* Search & Filter Files
* File Compression
* Email Notifications
* User Profiles
* Upload Progress Bar
* End-to-End Encryption
* Mobile Responsive Enhancements

---

# 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature/new-feature
```

3. Commit your changes

```bash
git commit -m "Add new feature"
```

4. Push to your branch

```bash
git push origin feature/new-feature
```

5. Open a Pull Request

---

# 👨‍💻 Author

**Vishvam Modi**

If you found this project helpful, consider giving it a ⭐ on GitHub!
