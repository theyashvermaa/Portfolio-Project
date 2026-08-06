
# Yash Verma - Recruiter-Focused MERN Stack Portfolio

A **professional, modern, responsive, and recruiter-focused portfolio website** built for **Yash Verma** (Full Stack MERN Developer & Computer Science Undergraduate). Built using the **MERN Stack** (MongoDB, Express.js, React.js, Node.js) styled with **Tailwind CSS** and designed with modern dark glassmorphic aesthetics.

---

## 🌟 Key Features

- **Hero Section with Typewriter Effect**: Cycles through key technical roles with glowing visual cards, instant resume download, and direct contact buttons.
- **Categorized Technical Skills**: Interactive filter tabs with animated level bars across Frontend, Backend, Databases, AI Integrations, Languages, and DevOps.
- **Featured Full-Stack Projects**: Showcases **FlatSync** (AI Flatmate Finder with 12-D Matching & Leaflet Maps), **TourCraft** (GPT-4 Travel Itinerary Platform), and **CertiChain** (SHA-256 Verifiable Certificate Platform) with live links, GitHub repos, and deep architectural modals.
- **Interactive Timeline**: Highlights hackathon build sprints (Buildathon 1.0, HackIndia Spark 4), competitive coding, and open-source contributions.
- **Verified Achievements & LeetCode**: Highlights **500+ LeetCode problems solved** (80%+ acceptance rate), Love Babbar C++ DSA Supreme 2.0 Batch certification, and hackathon deployments.
- **Production REST API & MongoDB Integration**: Secured contact form storing messages directly in MongoDB with real-time validation, rate limiting, and toast notifications.
- **JWT Admin Portal**: Secret login dashboard (`/api/auth/login`) allowing admins to review and delete contact submissions.
- **Performance & SEO Optimized**: Pre-configured meta tags, Open Graph cards, sitemap.xml, robots.txt, dynamic cursor spotlight, and mobile-first responsive layout.

---

## 🛠️ Tech Stack

### Frontend (`client/`)
- **Framework**: React.js 18 + Vite
- **Styling**: Tailwind CSS + Custom Glassmorphism & Animations
- **Icons**: Lucide React
- **Design Style**: Dark Slate Obsidian (`#090d16`), Violet/Indigo Glow, Smooth Scrolling, Keyboard Accessibility

### Backend (`server/`)
- **Runtime**: Node.js & Express.js
- **Architecture**: MVC Pattern (Models, Controllers, Routes, Middleware, Config)
- **Security & Optimization**: Helmet, CORS, Morgan, Express Rate Limit, Compression, JWT (JSON Web Tokens), Bcryptjs

### Database (`MongoDB`)
- **ODM**: Mongoose 8
- **Collections**: `contacts`, `admin`, `projects`, `skills`

---

## 📁 Project Structure

```
Portfolio/
├── client/
│   ├── public/
│   │   ├── favicon.ico
│   │   ├── robots.txt
│   │   ├── sitemap.xml
│   │   └── resume.pdf
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── ProjectModal.jsx
│   │   │   ├── Experience.jsx
│   │   │   ├── Education.jsx
│   │   │   ├── Achievements.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── Toast.jsx
│   │   │   ├── AdminModal.jsx
│   │   │   └── Footer.jsx
│   │   ├── data/
│   │   │   └── portfolioData.js
│   │   ├── index.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── contactController.js
│   │   └── portfolioController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── errorMiddleware.js
│   │   └── rateLimiter.js
│   ├── models/
│   │   ├── Admin.js
│   │   ├── Contact.js
│   │   ├── Project.js
│   │   └── Skill.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── contactRoutes.js
│   │   └── portfolioRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── README.md
└── .gitignore
```

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- MongoDB (Local instance or MongoDB Atlas URI)

### 2. Backend Setup (`server/`)
```bash
# Navigate to server directory
cd server

# Install backend dependencies
npm install

# Configure environment variables
# Copy .env.example to .env and adjust values if needed
cp .env.example .env

# Start backend server
npm run dev
```
The server will run at `http://localhost:5000`.

### 3. Frontend Setup (`client/`)
```bash
# Navigate to client directory
cd client

# Install frontend dependencies
npm install

# Start Vite dev server
npm run dev
```
The client will run at `http://localhost:5173`.

---

## 📡 REST API Documentation

| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/contact` | Submit contact form message | Public (Rate Limited) |
| `GET` | `/api/contact` | Fetch all submitted messages | Private (Admin JWT) |
| `DELETE` | `/api/contact/:id` | Delete a specific message | Private (Admin JWT) |
| `POST` | `/api/auth/login` | Authenticate admin & receive JWT | Public |
| `GET` | `/api/auth/verify` | Verify current JWT token | Private (Admin JWT) |
| `GET` | `/api/portfolio` | Fetch portfolio metadata JSON | Public |
| `GET` | `/api/health` | Server health check | Public |

---

## 🔐 Environment Variables

### Server (`server/.env`)
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/yash_portfolio
JWT_SECRET=yash_verma_portfolio_jwt_secret_key_2026
ADMIN_USERNAME=admin
ADMIN_PASSWORD=yash_verma_admin_2026
CLIENT_URL=http://localhost:5173
```

---

## 🌐 Deployment Guide

### Frontend Deployment (Vercel)
1. Push `client` to GitHub repository.
2. Import project into Vercel dashboard.
3. Set root directory to `client`.
4. Deploy!

### Backend Deployment (Render)
1. Push `server` to GitHub repository.
2. Create a new Web Service on Render.
3. Set root directory to `server`.
4. Set build command: `npm install` and start command: `node server.js`.
5. Add Environment Variables (`MONGO_URI`, `JWT_SECRET`, etc.).

---

## 📄 License
This project is open-source under the [MIT License](LICENSE). Built for **Yash Verma**.
