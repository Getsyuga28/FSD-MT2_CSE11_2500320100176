# FSD_Midterm2 — Hotel Management

A simple Node.js, Express, and MongoDB app for managing rooms, customers, and room bookings.

## Run it

1. Ensure MongoDB is running locally.
2. Open a terminal in `Backend` and run `npm install`.
3. Copy `Backend/.env.example` to `Backend/.env` if you want to set a custom port or MongoDB URI. Defaults are port 3000 and `mongodb://localhost:27017/Midterm2`.
4. From `Backend`, run `npm run dev`.
5. Open `http://localhost:3000` in your browser.

## Booking API

- `POST /api/bookings` — create booking. Send `customerId`, `roomId`, `checkInDate`, `checkOutDate`, and `numberOfGuests`. The API calculates `totalAmount` from the room price and number of nights. `bookingStatus` starts as `confirmed`; `bookingDate` is automatic.
- `GET /api/booking` — list bookings.
- `GET /api/booking/:id` — retrieve one booking.
- `GET /api/booking/customer/:customerId` — retrieve a customer's bookings.
- `PUT /api/booking/:id/cancel` — cancel a booking.

The API checks that customer and room IDs exist, the guest count fits the room, dates are valid, and the room is not already booked for overlapping dates. Confirmed bookings reserve those dates; cancelled bookings release them.
