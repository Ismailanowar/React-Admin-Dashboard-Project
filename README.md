# React Admin Dashboard Project

A modern **React Dashboard Application** with authentication, member management, and a professional admin layout.

This project demonstrates how to build a **complete React application** with routing, protected dashboard pages, and CRUD functionality.

---

# Features

### Website Pages

* Home Page
* About Page
* Login / Register System

### Dashboard

* Protected Dashboard Layout
* Sidebar Navigation
* Top Navigation Bar
* Profile Page
* Settings Page

### Members Management

* Add Member
* Edit Member
* Delete Member
* Search Members
* Members Table
* Member Email Support
* LocalStorage database

### UI Features

* Admin Dashboard Layout
* Sidebar Navigation
* Top Navbar
* Toast Notifications
* Dashboard Statistics

---

# Project Structure

```
src
│
├── components
│
├── context
│   └── AuthContext.jsx
│
├── features
│   └── dashboard
│       ├── Dashboard.jsx
│       ├── Member.jsx
│       ├── Profile.jsx
│       ├── Settings.jsx
│       └── members
│           ├── AddMember.jsx
│           └── Members.jsx
│
├── layouts
│   ├── MainLayout.jsx
│   └── DashboardLayout.jsx
│
├── pages
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Login.jsx
│   └── Register.jsx
│
├── router.jsx
└── main.jsx
```

---

# Installation

Clone the repository:

```
git clone https://github.com/yourusername/react-dashboard-project.git
```

Navigate to the project folder:

```
cd react-dashboard-project
```

Install dependencies:

```
npm install
```

Run the development server:

```
npm run dev
```

Open in browser:

```
http://localhost:5173
```

---

# Technologies Used

* React
* React Router
* Context API
* JavaScript
* Vite
* LocalStorage
* React Toastify

---

# Dashboard Pages

| Page      | Description              |
| --------- | ------------------------ |
| Dashboard | Overview statistics      |
| Members   | Members management       |
| Profile   | User profile information |
| Settings  | User preferences         |

---

# Members CRUD System

The project includes a complete **CRUD system**:

* Create Member
* Read Members
* Update Member
* Delete Member

All member data is stored in **LocalStorage**.

---

# Future Improvements

* Dark Mode
* Pagination
* Backend API (Node.js / Express)
* Database (MongoDB)
* Role-based authentication
* Chart analytics

---

# Author

Created as a **React Dashboard learning project**.

---

# License

This project is open source and free to use for educational purposes.
