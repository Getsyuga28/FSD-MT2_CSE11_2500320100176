# FSD_Midterm2 

This project is a simple hotel management system built with Node.js, Express, and MongoDB. It manages rooms, customers, and bookings through a basic web interface and REST API. It validates booking dates and guest capacity, calculates booking totals from nightly room prices, detects date conflicts, and allows confirmed bookings to be cancelled.

| Endpoint | Purpose |
|---|---|
| `POST /api/rooms` | Add a hotel room |
| `GET /api/rooms` | List all hotel rooms |
| `GET /api/rooms/:id` | Retrieve one hotel room |
| `PUT /api/rooms/:id` | Update a hotel room |
| `DELETE /api/rooms/:id` | Delete a hotel room |
| `POST /api/customers` | Register a new customer |
| `GET /api/customers` | List all registered customers |
| `GET /api/customers/:id` | Retrieve one customer |
| `PUT /api/customers/:id` | Update customer details |
| `DELETE /api/customers/:id` | Delete a customer |
| `POST /api/bookings` | Create a room booking |
| `GET /api/booking` | List all room bookings |
| `GET /api/booking/:id` | Retrieve one room booking |
| `GET /api/booking/customer/:customerId` | List bookings for customer |
| `PUT /api/booking/:id/cancel` | Cancel a confirmed booking |
