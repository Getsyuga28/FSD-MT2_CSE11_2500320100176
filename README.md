# FSD_Midterm2 — Hotel Management

A simple Node.js, Express, and MongoDB application for managing hotel rooms and customers.

## Run it

1. Ensure MongoDB is running locally.
2. Open a terminal in `Backend` and run `npm install`.
3. Copy `Backend/.env.example` to `Backend/.env` if you want to set a custom port or MongoDB URI. Defaults are port 3000 and `mongodb://localhost:27017/Midterm2`.
4. From `Backend`, run `npm run dev`.
5. Open `http://localhost:3000` in your browser. Postman can use the same server.

The browser interface is in `Frontend`. The API provides room CRUD at `/api/rooms` and customer CRUD at `/api/customers`.

Customer fields: `customerName`, `email`, `phone`, `address`, `idProofType`, and automatically assigned `createdAt`.
