# WanderLust 🌍  https://wanderlust-8qk4.onrender.com


A full-stack Airbnb-inspired accommodation booking platform built with Node.js, Express, MongoDB, and EJS. Users can browse listings, search and filter destinations, book stays, leave reviews, save favorites to a wishlist, and manage their own listings as a host.

## Screenshots
<img width="1920" height="965" alt="image" src="https://github.com/user-attachments/assets/bb223ba4-ca5e-421a-91b5-19cb0030ea0c" />
<img width="1920" height="965" alt="image" src="https://github.com/user-attachments/assets/720a7b42-55fc-4784-9732-230998490a30" />
<img width="1920" height="965" alt="image" src="https://github.com/user-attachments/assets/7d5c0b51-c5e1-4ce5-87e4-d08597826c30" />
<img width="1920" height="965" alt="image" src="https://github.com/user-attachments/assets/0f1a56d3-7388-4fd4-9317-79063d5ae880" />
<img width="1920" height="941" alt="image" src="https://github.com/user-attachments/assets/92e0e2e3-de82-4ea3-a008-7d7ab1d22609" />
<img width="1920" height="965" alt="image" src="https://github.com/user-attachments/assets/dcd152e1-32e3-40c7-862a-e6a5a2562668" />
<img width="1920" height="965" alt="image" src="https://github.com/user-attachments/assets/110a0902-ad0f-4bdc-812f-2dfb5b134a2c" />

## Features

- **User Authentication** — Signup/login with Passport.js (local strategy), session-based auth with secure cookies
- **Listings CRUD** — Create, view, edit, and delete property listings with multiple image uploads (Cloudinary)
- **Interactive Maps** — Each listing is geocoded and displayed on a Mapbox map
- **Reviews & Ratings** — Users can leave star ratings and comments; average ratings shown on listing cards
- **Booking System** — Book a stay with check-in/check-out dates, guest count, and automatic price calculation
- **My Bookings Dashboard** — View and cancel upcoming bookings
- **Wishlist** — Save favorite listings with a heart-toggle, view them all on a dedicated wishlist page
- **Search & Filters** — Search listings by title, location, or country
- **Pagination** — Listings are paginated for performance and usability
- **Owner Dashboard (My Listings)** — Hosts can manage all their own listings in one place
- **Security Hardening**
  - Rate limiting on login (prevents brute-force attacks)
  - NoSQL injection protection (`express-mongo-sanitize`)
  - Security headers via Helmet (CSP configured for Mapbox/Bootstrap/Cloudinary)
  - Secure, environment-aware session cookies

## Tech Stack

**Backend:** Node.js, Express.js, MongoDB, Mongoose
**Frontend:** EJS, EJS-Mate, Bootstrap 5
**Auth:** Passport.js (Local Strategy, Google OAuth-ready)
**File Uploads:** Multer, Cloudinary
**Maps/Geocoding:** Mapbox GL JS, Mapbox Geocoding API
**Session Store:** connect-mongo (MongoDB-backed sessions)
**Validation:** Joi
**Security:** Helmet, express-rate-limit, express-mongo-sanitize

## Project Structure

```
WanderLust/
├── backend/
│   ├── app.js              # Entry point
│   ├── controllers/        # Route logic
│   ├── models/             # Mongoose schemas (User, Listing, Review, Booking)
│   ├── routes/              # Express routers
│   ├── middleware.js        # Auth & validation middleware
│   ├── schema.js            # Joi validation schemas
│   ├── cloudConfig.js       # Cloudinary/Multer setup
│   └── init/                # Database seed script
├── frontend/
│   ├── views/                # EJS templates
│   └── public/                # CSS, client-side JS
├── package.json
└── .env                     # Environment variables (not committed)
```

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- A MongoDB Atlas account (free tier works)
- A Cloudinary account (free tier works)
- A Mapbox account (free tier works)

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/PV0319/Wanderlust.git
   cd Wanderlust
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Create a `.env` file in the project root with the following variables:
   ```
   ATLASDB_URL=your_mongodb_atlas_connection_string
   SECRET=your_session_secret
   CLOUD_NAME=your_cloudinary_cloud_name
   CLOUD_API_KEY=your_cloudinary_api_key
   CLOUD_API_SECRET=your_cloudinary_api_secret
   MAP_TOKEN=your_mapbox_access_token
   GOOGLE_CLIENT_ID=your_google_oauth_client_id
   GOOGLE_CLIENT_SECRET=your_google_oauth_client_secret
   GOOGLE_CALLBACK_URL=http://localhost:8080/auth/google/callback
   ```
   *(Google OAuth variables are optional — only needed if using Google login)*

4. Seed the database with sample listings
   ```bash
   npm run seed
   ```
   This creates a test user (`testadmin` / `password123`) and populates sample listings with geocoded locations.

5. Start the server
   ```bash
   npm start
   ```

6. Visit `http://localhost:8080`
7. [Homepage](screenshots/homepage.png)
8. [Listing detail](screenshots/listing_detail.png)
9. [Create new listing page](screenshots/create_listings.png)
10. [Listing map detail](screenshots/listing_map_detail.png)
11. [Bookings page](screenshots/bookings.png)
12. [My listings page](screenshots/my_listings_page.png)
13. [Wishlist page](screenshots/wishlist.png)

## Available Scripts

| Command | Description |
|---|---|
| `npm start` | Starts the server with nodemon (auto-restart on changes) |
| `npm run seed` | Wipes and reseeds the listings database with sample data |

## License

This project is for educational purposes.
