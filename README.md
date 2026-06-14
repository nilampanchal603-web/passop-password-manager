# 🔐 PassOP - Password Manager

PassOP is a secure password management web application built using React, Tailwind CSS, Node.js, Express.js, and MongoDB. It allows users to store, manage, edit, and delete passwords securely.

## 🚀 Features

* Add new passwords
* View saved passwords
* Edit existing passwords
* Delete passwords
* Copy credentials to clipboard
* MongoDB database integration
* Responsive user interface
* Toast notifications for actions
* Show/Hide password functionality

## 🛠️ Tech Stack

### Frontend

* React.js
* Vite
* Tailwind CSS
* React Toastify

### Backend

* Node.js
* Express.js
* MongoDB
* CORS
* Dotenv

## 📂 Project Structure

```text
PASSOP-MONGOO
│
├── backend
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── public
│
├── src
│   ├── assets
│   ├── components
│   │   ├── Navbar.jsx
│   │   ├── Manager.jsx
│   │   └── Footer.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── App.css
│
├── package.json
├── README.md
└── .gitignore
```

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/your-username/passop-mongoo.git
```

### Frontend Setup

```bash
npm install
npm run dev
```

### Backend Setup

```bash
cd backend
npm install
node server.js
```

## 🔑 Environment Variables

Create a `.env` file inside the backend folder.

```env
MONGO_URI=your_mongodb_connection_string
PORT=3000
```

## 📄 License

This project is licensed under the MIT License.

---

Made with ❤️ using React, Tailwind CSS, Node.js, Express.js, and MongoDB.
