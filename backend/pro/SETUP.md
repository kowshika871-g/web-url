# Backend Setup Instructions

## Prerequisites
- Node.js (v18+)
- PostgreSQL database

## Setup Steps

### 1. Install Dependencies
```bash
cd backend/pro
npm install
```

### 2. Configure Environment
The `.env` file is already configured with:
```
PG_HOST=localhost
PG_PORT=5432
PG_USER=postgres
PG_PASSWORD=Kowshi123@
PG_DATABASE=urls
PORT=5000
```

Update these values if your PostgreSQL setup is different.

### 3. Create Database
```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE urls;

# Exit psql
\q
```

### 4. Initialize Database Schema
```bash
# Run the init.sql file
psql -U postgres -d urls -f init.sql
```

Or manually run:
```sql
CREATE TABLE IF NOT EXISTS links (
  code VARCHAR(8) PRIMARY KEY,
  url VARCHAR(2048) NOT NULL,
  clicks INTEGER DEFAULT 0 NOT NULL,
  last_clicked TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_links_created_at ON links(created_at DESC);
```

### 5. Start the Application
```bash
npm run start:dev
```

The backend will run on: http://localhost:5000

## API Endpoints

- `GET /healthz` - Health check
- `POST /api/links` - Create short link
- `GET /api/links` - List all links
- `GET /api/links/:code` - Get link stats
- `DELETE /api/links/:code` - Delete link
- `GET /:code` - Redirect to original URL

## Testing

### Health Check
```bash
curl http://localhost:5000/healthz
```

### Create Link
```bash
curl -X POST http://localhost:5000/api/links \
  -H "Content-Type: application/json" \
  -d '{"url":"https://example.com","code":"test123"}'
```

### List Links
```bash
curl http://localhost:5000/api/links
```

### Test Redirect
Visit: http://localhost:5000/test123

## Troubleshooting

**Database connection error?**
- Check PostgreSQL is running
- Verify credentials in .env file
- Ensure database 'urls' exists

**Port already in use?**
- Change PORT in .env file

**Module not found errors?**
- Run `npm install` again
- Delete node_modules and package-lock.json, then reinstall
