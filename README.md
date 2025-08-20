# Balaji Waste Paper Mart – Phase 1 (MVP)

Public site + pickup request form + admin dashboard with weight/rate/amount and CSV export.

## Tech
- Node.js (Express)
- SQLite (better-sqlite3)
- EJS templates
- dotenv for environment variables

## File Structure
```
balaji-phase1/
├── .env
├── .gitignore
├── package.json
├── README.md
└── src/
    ├── server.js
    ├── db.js
    ├── routes/
    │   ├── public.js
    │   └── admin.js
    ├── views/
    │   ├── layout.ejs
    │   ├── home.ejs
    │   ├── pickup.ejs
    │   ├── thankyou.ejs
    │   └── admin.ejs
    └── public/
        └── css/
            └── styles.css
```

## Environment
Edit **.env**:
```
ADMIN_KEY=balaji123
PORT=3000
SHOP_PHONE=+91 99999 99999
SHOP_TAGLINE=Chennai • Since 1998
```

## Step-by-Step Setup

1. Ensure Node.js 18+ is installed:
   - `node -v`

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the server:
   ```bash
   npm start
   ```

4. Open in browser:
   - Public site: `http://localhost:3000`
   - Admin: `http://localhost:3000/admin?key=balaji123`

5. Change the admin key:
   - Update `ADMIN_KEY` in `.env`, restart the server.

6. Export data:
   - Click **Export CSV** on the admin page to download all records.

## Data Types (DB Schema)

Table: `pickup_requests`
- `id` INTEGER PRIMARY KEY AUTOINCREMENT
- `created_at` TEXT (ISO local datetime)
- `name` TEXT (required)
- `phone` TEXT (required)
- `address` TEXT (required)
- `item_type` TEXT (required)
- `status` TEXT (default: "Pending", values: "Pending" | "Completed")
- `weight_kg` REAL (nullable)
- `rate_per_kg` REAL (nullable)
- `amount` REAL (nullable, computed as weight_kg * rate_per_kg)
- `notes` TEXT (nullable)

## Production Tips
- Use a process manager (pm2) or deploy on Render/Railway.
- Use HTTPS (via proxy) and a stronger ADMIN_KEY.
- Backup `balaji.db` regularly.
