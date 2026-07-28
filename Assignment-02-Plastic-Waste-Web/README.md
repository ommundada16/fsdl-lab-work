# Assignment 02 — EcoCycle: Plastic Waste Recycling Platform

A full MERN stack application for scheduling plastic-waste pickups, earning reward
coins, and redeeming them for eco-friendly products.

## Technologies Used
- **Frontend:** React (Vite), React Router, Zustand, Tailwind CSS, Axios
- **Backend:** Node.js, Express, JWT auth, bcrypt, express-mongo-sanitize
- **Database:** MongoDB (via Mongoose)

## Features
- Phone number + OTP signup/login (JWT-based sessions)
- Schedule a plastic waste pickup and track its status
- Earn reward coins per pickup, redeem them in a product marketplace
- Cart and checkout flow
- User profile and settings

## How to Run
```bash
# Backend
cd source-code/backend
npm install
cp .env.example .env   # fill in MONGO_URI / JWT_SECRET
npm run dev             # http://localhost:5000

# Frontend (separate terminal)
cd source-code/frontend
npm install
npm run dev              # http://localhost:5173
```

## Original Repository
https://github.com/ommundada16/plastic_waste_web

## Screenshots
See [output-screenshots](./output-screenshots/) for proof of working output.
