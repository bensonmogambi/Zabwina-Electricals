<h1 align="center">⚡ Zabwina Electricals</h1>

<p align="center">
  <b>Business website for Zabwina Electricals, an electrical engineering firm in Kenya</b><br/>
  Installations · Maintenance & repairs · Tenders for new buildings · Electrical products
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
</p>

<p align="center">
  <a href="LIVE_URL"><img src="https://img.shields.io/badge/Live%20Site-Visit-2EA44F?style=for-the-badge&logo=vercel" /></a>
</p>

---

## 📖 Overview

**Zabwina Electricals** is the online home of a Kenyan electrical engineering firm. It helps the business:

- **Win more work:** show completed projects, the services offered and how to get in touch
- **Get maintenance and repair jobs:** clients book a service or request a quote online
- **Bid on tenders:** keep track of electrical tenders for new and upcoming buildings
- **Sell electrical products:** a catalogue of the cables, fittings, switches, lighting and other products the firm supplies

<!-- Add a screenshot: save it to docs/screenshot.png and uncomment the line below -->
<!-- <p align="center"><img src="docs/screenshot.png" alt="Zabwina Electricals homepage" width="800" /></p> -->

---

## ✨ Features

### For clients
- 🏠 **Home page** with services, why to choose Zabwina, and calls to action
- 🔌 **Services:** wiring and installation, maintenance, repairs, inspections and compliance
- 🖼️ **Project portfolio** with photos of completed jobs
- 🛒 **Product catalogue** with categories, prices and enquiry or order requests
- 📝 **Quote and booking requests** for maintenance and installation jobs
- 📞 **Contact:** phone, WhatsApp, email and location map
- 📱 **Fully responsive** on mobile, tablet and desktop

### For the admin
- 🔐 **Secure admin login** (JWT)
- 📦 **Product management:** add, edit and remove products, prices and stock
- 📋 **Job and quote requests:** view, update status and follow up
- 🏗️ **Tender tracker:** record tenders, deadlines and bid status
- 🖼️ **Portfolio management:** upload new project photos

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, CSS |
| Backend | Node.js, Express |
| Database | MongoDB (Mongoose) |
| Auth | JSON Web Tokens (JWT) |
| Hosting | Vercel (frontend), Render or Railway (backend) |

---

## 📁 Project Structure

```
zabwina-electricals/
├── client/              # React + Vite frontend
│   ├── src/
│   │   ├── components/  # Navbar, Footer, ServiceCard, ProductCard...
│   │   ├── pages/       # Home, Services, Products, Projects, Contact, Admin
│   │   └── services/    # API calls
│   └── package.json
├── server/              # Express API
│   ├── models/          # Product, Job, Tender, Project, User
│   ├── routes/
│   ├── controllers/
│   ├── middleware/      # auth, error handling
│   └── server.js
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local or MongoDB Atlas)

### 1. Clone the repo
```bash
git clone https://github.com/bensonmogambi/REPO_NAME.git
cd REPO_NAME
```

### 2. Set up the backend
```bash
cd server
npm install
```

Create `server/.env`:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

```bash
npm run dev
```

### 3. Set up the frontend
```bash
cd ../client
npm install
```

Create `client/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

```bash
npm run dev
```

Open **http://localhost:5173** 🎉

---

## 🔌 API Overview

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/products` | List products |
| `POST` | `/api/products` | Add product *(admin)* |
| `POST` | `/api/jobs` | Submit a quote or booking request |
| `GET` | `/api/jobs` | List job requests *(admin)* |
| `GET` | `/api/tenders` | List tracked tenders *(admin)* |
| `POST` | `/api/tenders` | Add a tender *(admin)* |
| `POST` | `/api/auth/login` | Admin login |

---

## 🗺 Roadmap

- [ ] M-Pesa (Daraja) payments for product orders
- [ ] Automatic WhatsApp or SMS alerts for new job requests
- [ ] Tender deadline reminders
- [ ] Customer reviews and testimonials
- [ ] SEO improvements for local search ("electrician in Nairobi")

---

## 👨‍💻 Developer

**Benson Mogambi**, Full-Stack Software Engineer

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/benson-mogambi-a5b201213)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github)](https://github.com/bensonmogambi)
[![Email](https://img.shields.io/badge/Email-EA4335?style=flat-square&logo=gmail&logoColor=white)](mailto:mogambibenson2@gmail.com)

---

## 📄 License

© 2026 Zabwina Electricals. All rights reserved. The source code is shared for portfolio purposes only.
