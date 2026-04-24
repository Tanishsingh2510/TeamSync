# TeamForge — MERN Team Management App

A full-stack MERN application for managing team members with profile photos, contact details, and role tracking.

---

## 🛠 Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Frontend   | React.js, React Router, Axios     |
| Backend    | Node.js, Express.js               |
| Database   | MongoDB (Mongoose ODM)            |
| File Upload| Multer                            |
| Dev Tools  | VS Code, MongoDB Compass, Nodemon |

---

## 📁 Project Structure

```
team-app/
├── backend/
│   ├── models/
│   │   └── Member.js          # Mongoose schema
│   ├── routes/
│   │   └── memberRoutes.js    # API routes
│   ├── uploads/               # Uploaded profile images
│   ├── .env                   # Environment variables
│   ├── .gitignore
│   ├── package.json
│   └── server.js              # Express entry point
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   └── Navbar.css
    │   ├── pages/
    │   │   ├── Home.js / Home.css
    │   │   ├── AddMember.js / AddMember.css
    │   │   ├── ViewMembers.js / ViewMembers.css
    │   │   └── MemberDetails.js / MemberDetails.css
    │   ├── App.js
    │   ├── App.css
    │   ├── index.js
    │   └── index.css
    ├── .gitignore
    └── package.json
```

---

## ⚙️ Installation & Setup

### Prerequisites
- Node.js (v18+)
- MongoDB running locally (or MongoDB Atlas URI)

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/YOUR_TEAM_NAME.git
cd YOUR_TEAM_NAME
```

### 2. Setup Backend
```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` folder:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/teamapp
```

Start the backend:
```bash
npm run dev      # with nodemon (development)
# or
npm start        # production
```

### 3. Setup Frontend
```bash
cd ../frontend
npm install
npm start
```

The app opens at **http://localhost:3000**

---

## 🔌 API Endpoints

| Method | Endpoint           | Description                  |
|--------|--------------------|------------------------------|
| GET    | `/api/members`     | Get all team members         |
| GET    | `/api/members/:id` | Get a single member by ID    |
| POST   | `/api/members`     | Add a new member (form-data) |
| DELETE | `/api/members/:id` | Delete a member              |

### Test in browser (GET requests):
- All members: `http://localhost:5000/api/members`
- Single member: `http://localhost:5000/api/members/<member_id>`

### POST body (multipart/form-data):
| Field  | Type   | Required |
|--------|--------|----------|
| name   | string | ✅       |
| role   | string | ✅       |
| email  | string | ✅       |
| phone  | string | ❌       |
| bio    | string | ❌       |
| image  | file   | ❌       |

---

## 📸 Pages

| Page            | Route             | Description                              |
|-----------------|-------------------|------------------------------------------|
| Home            | `/`               | Landing page with team intro and nav     |
| Add Member      | `/add`            | Form to add a new team member            |
| View Members    | `/members`        | Grid of all members with photos          |
| Member Details  | `/members/:id`    | Full profile of a single member          |

---

## 📝 Notes

- Profile images are saved to `backend/uploads/` and served statically at `http://localhost:5000/uploads/<filename>`
- The `uploads/` folder is excluded from Git via `.gitignore` (only `.gitkeep` is committed)
- Frontend proxies API requests to `http://localhost:5000` via the `"proxy"` field in `package.json`
