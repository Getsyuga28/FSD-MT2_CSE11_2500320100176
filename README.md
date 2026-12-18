@'
# FSD_Midterm2 — Hotel Room Booking Manager

Simple hotel room management system using Node.js, Express, MongoDB, and a lightweight browser UI.

## Run it

1. Ensure MongoDB is running locally.
2. Open a terminal in `Backend` and run `npm install`.
3. Copy `Backend/.env.example` to `Backend/.env` if you want to set a custom port or MongoDB URI. Defaults are port 3000 and `mongodb://localhost:27017/Midterm2`.
4. From `Backend`, run `npm run dev`.
5. Open `http://localhost:3000` in your browser. Postman can use the same server at `/api/rooms`.

The frontend is served by Express from `Frontend`. The REST API provides POST, GET all, GET by id, PUT, and DELETE at `/api/rooms`.
