# 📅 DaySync – Daily Manager Backend

DaySync is a **daily management application backend** built for backend development practice.  
It helps users **record journal entries**, **manage to-do lists**, and **share journal access** with other users.  
The backend is powered by **MongoDB** and includes secure **authentication with password hashing**.

---

## 🚀 Features

- 📝 **Journal Entries** – Create, read, update, and delete personal journal entries.
- ✅ **To-Do Lists** – Manage daily tasks with CRUD functionality.
- 👥 **Shared Journal Access** – Share selected journal entries with other registered users.
- 🔒 **User Authentication** – Secure login/signup using password hashing.
- 📦 **MongoDB Database** – Store and retrieve all user and entry data efficiently.
- 🔄 **RESTful API Endpoints** – Modular and scalable API design.

---

## 🛠 Tech Stack

- **Backend:** Python (Flask / FastAPI) or Node.js (Express) *(depending on your implementation)*
- **Database:** MongoDB
- **Authentication:** JWT (JSON Web Tokens) or session-based auth
- **Security:** Password hashing with `bcrypt`
- **Deployment:** Local or cloud (MongoDB Atlas recommended)

---

## 📂 API Endpoints

### **Authentication**
| Method | Endpoint       | Description               |
|--------|----------------|---------------------------|
| POST   | `/signup`      | Register a new user       |
| POST   | `/login`       | Login and get auth token  |

### **Journal**
| Method | Endpoint                | Description                     |
|--------|-------------------------|---------------------------------|
| GET    | `/journals`              | Get all personal journal entries |
| POST   | `/journals`              | Create a new journal entry       |
| PUT    | `/journals/:id`          | Update a journal entry           |
| DELETE | `/journals/:id`          | Delete a journal entry           |
| POST   | `/journals/share/:id`    | Share journal entry with another user |

### **To-Do Lists**
| Method | Endpoint        | Description                   |
|--------|-----------------|-------------------------------|
| GET    | `/todos`        | Get all to-do list items       |
| POST   | `/todos`        | Add a new to-do item           |
| PUT    | `/todos/:id`    | Update a to-do item            |
| DELETE | `/todos/:id`    | Delete a to-do item            |

---

## ⚙️ Installation & Setup

1️⃣ **Clone the repository**
```bash
git clone https://github.com/yourusername/daysync.git
cd daysync
