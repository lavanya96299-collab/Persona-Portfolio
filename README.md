# Lavanya — Full Stack Personal Portfolio

A modern, responsive full-stack personal portfolio website built with **React**, **Node.js**, **Express**, and **MongoDB (Mongoose)**.

## Features

- **Dark Navy & Violet Glassmorphism Theme** with smooth scroll-reveal animations, glowing accents, and responsive mobile drawer navigation.
- **Home / Hero Section** with professional introduction, custom profile placeholder, working PDF resume download (`Lavanya_Resume.pdf`), smooth project navigation, and social links.
- **About & Skills Sections** highlighting academic background, career focus, and core technical stack (`Java`, `SQL`, `HTML`, `CSS`, `JavaScript`, `MongoDB`).
- **Projects Section** featuring 3 projects with interactive **View Details** modals and GitHub links:
  1. Multilingual Public Grievance Redressal Portal
  2. AI-Powered Real-Time Video Content Moderation
  3. Personal Portfolio Website
- **Education Timeline** covering Bannari Amman Institute of Technology (B.E. CSE, 2028, CGPA 6.0) and KG Girls Higher Secondary School (12th: 84%, 10th: 84.4%).
- **MongoDB-backed Projects and Contact Form** with project records seeded into the `projects` collection on first startup, plus contact form validation, rate limiting, Helmet security headers, CORS configuration, and persistent contact storage.

---

## Folder Structure

```text
PersonalPortfolio/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── contactController.js
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── models/
│   │   └── Contact.js
│   ├── routes/
│   │   └── contactRoutes.js
│   ├── tests/
│   │   └── contact.test.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   │   ├── Lavanya_Resume.pdf
│   │   └── favicon.svg
│   ├── src/
│   │   ├── assets/
│   │   │   └── profile-avatar.svg
│   │   ├── components/
│   │   ├── data/
│   │   │   └── portfolioData.js
│   │   ├── sections/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

---

## Prerequisites

- **Node.js** (v18+ LTS recommended) & **npm**
- **MongoDB** (either [MongoDB Atlas](https://www.mongodb.com/atlas) free tier or a local MongoDB Community Server)

---

## MongoDB Configuration

### Option A: MongoDB Atlas (Recommended)
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/atlas) and deploy an **M0 Free Cluster**.
2. Create a database user with a username and password under **Database Access**.
3. Under **Network Access**, allow your IP address (or `0.0.0.0/0` for Render deployment).
4. Click **Connect -> Drivers** and copy your connection string:
   ```text
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/lavanya_portfolio?retryWrites=true&w=majority
   ```

### Option B: Local MongoDB
1. Install and start MongoDB Community Server locally (`mongod`).
2. Use the local URI:
   ```text
   mongodb://127.0.0.1:27017/lavanya_portfolio
   ```

---

## Local Setup & Running the App

### 1. Configure & Start the Backend
```bash
cd PersonalPortfolio/backend
npm install
```

Create a `.env` file from `.env.example`:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/lavanya_portfolio
CLIENT_URL=http://localhost:5173
```

Start the Express API server:
```bash
npm run dev
```

Verify health endpoint: `GET http://localhost:5000/api/health`

### 2. Configure & Start the Frontend
Open a second terminal:
```bash
cd PersonalPortfolio/frontend
npm install
```

(Optional) Create `frontend/.env` from `.env.example` to customize your displayed email address:
```env
VITE_API_URL=
VITE_CONTACT_EMAIL=your-email@example.com
```

Start the Vite dev server:
```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## Customizing Your Email & Photo

- **Email Placeholder:** Update `VITE_CONTACT_EMAIL` in `frontend/.env` (or update the fallback in `frontend/src/data/portfolioData.js`).
- **Profile Image:** Replace `frontend/src/assets/profile-avatar.svg` or update the import in `frontend/src/sections/Hero.jsx`.
- **Resume PDF:** Replace `frontend/public/Lavanya_Resume.pdf` with your latest resume PDF whenever needed.

---

## API Reference

- `GET /api/health` — Returns backend status and current MongoDB connection state.
- `GET /api/projects` — Returns project details stored in MongoDB. The backend inserts the included starter projects when the `projects` collection is empty.
- `POST /api/contact` — Validates `{ fullName, email, subject, message }`, stores the document in the `contacts` collection in MongoDB, and returns `201 Created` with the saved record metadata.

---

## Deployment Instructions

### 1. Deploy Backend to Render
1. Push the `PersonalPortfolio` repository to GitHub.
2. Log in to [Render](https://render.com) and click **New + -> Web Service**.
3. Connect your GitHub repository and configure:
   - **Root Directory:** `backend`
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. Add Environment Variables in Render:
   - `NODE_ENV` = `production`
   - `MONGO_URI` = `<your MongoDB Atlas connection string>`
   - `CLIENT_URL` = `https://<your-vercel-app>.vercel.app`
5. Deploy and copy your Render URL (e.g., `https://lavanya-portfolio-api.onrender.com`).
6. Verify `https://lavanya-portfolio-api.onrender.com/api/health` returns `"database": "connected"`.

### 2. Deploy Frontend to Vercel
1. Log in to [Vercel](https://vercel.com) and click **Add New... -> Project**.
2. Import your GitHub repository and configure:
   - **Framework Preset:** `Vite`
   - **Root Directory:** `frontend`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Add Environment Variables in Vercel:
   - `VITE_API_URL` = `https://lavanya-portfolio-api.onrender.com` (no trailing slash)
   - `VITE_CONTACT_EMAIL` = `<your real email address>`
4. Click **Deploy**.
5. Copy your live Vercel URL and confirm it matches `CLIENT_URL` in Render's environment variables so CORS allows browser requests.
