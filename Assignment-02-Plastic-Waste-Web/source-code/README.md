# EcoCycle — Plastic Waste Recycling Platform

A full MERN stack app for scheduling plastic-waste pickups, earning reward coins,
and redeeming them for eco-friendly products.

## Stack

| Layer | Tech |
|---|---|
| Database | MongoDB (via Mongoose) |
| Backend | Express, JWT auth, bcrypt, `express-mongo-sanitize` |
| Frontend | React (via Vite), React Router, Zustand, Tailwind CSS, Axios |

## Features

- Phone number + OTP signup/login (JWT-based sessions)
- Schedule a plastic waste pickup, track its status
- Earn reward coins per pickup, redeem them in a product marketplace
- Cart and checkout flow
- User profile and settings

## Project structure

```
backend/    Express API + MongoDB models/controllers/routes
frontend/   React app (Vite + Tailwind)
```

## Running it locally

**Prerequisites**: Node.js, and a MongoDB instance (local `mongod` or a connection
string from MongoDB Atlas).

### Backend

```
cd backend
npm install
cp .env.example .env   # then edit MONGO_URI / JWT_SECRET as needed
npm run seed            # optional: populates sample products
npm run dev              # starts on http://localhost:5000
```

### Frontend

```
cd frontend
npm install
npm run dev               # starts on http://localhost:5173
```

The frontend expects the backend on `http://localhost:5000` (CORS is configured
for `http://localhost:5173` in `backend/server.js`).

Demo login uses OTP `123456` on the login screen.

## Environment variables (`backend/.env`)

See [`backend/.env.example`](backend/.env.example) for the full list:
`PORT`, `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `OTP_SECRET`. None of these
are committed — copy the example file and fill in your own values.

## License

ISC
