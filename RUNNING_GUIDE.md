# URL Shortener - Running Guide

## Current Status ✅

Both frontend and backend are running successfully!

### Backend
- **URL:** http://localhost:5001
- **Status:** Running
- **Database:** Connected to PostgreSQL (urls database)
- **Table:** `links` table created and ready

### Frontend
- **URL:** http://localhost:3000
- **Status:** Running
- **Connected to:** Backend at http://localhost:5001

## Access the Application

1. **Open your browser** and go to: http://localhost:3000
2. You'll see the dashboard where you can:
   - Create short links (with optional custom codes)
   - View all links in a table
   - Search/filter links
   - Sort by code, clicks, or last clicked
   - Copy short URLs to clipboard
   - Delete links

## How to Use

### Create a Short Link
1. Enter a long URL (e.g., https://example.com/very/long/url)
2. Optionally enter a custom code (6-8 alphanumeric characters)
3. Click "Create Link"
4. The short URL will be: http://localhost:5001/{code}

### View Statistics
1. Click on any code in the table
2. You'll see detailed stats:
   - Total clicks
   - Last clicked time
   - Created time
   - Target URL

### Test Redirect
1. Copy a short URL (e.g., http://localhost:5001/abc123)
2. Paste it in your browser
3. You'll be redirected to the original URL
4. The click count will increment

## API Endpoints

All available at http://localhost:5001:

- `GET /healthz` - Health check
- `POST /api/links` - Create short link
- `GET /api/links` - List all links
- `GET /api/links/:code` - Get link stats
- `DELETE /api/links/:code` - Delete link
- `GET /:code` - Redirect to original URL (302)

## Test with cURL

```bash
# Health check
curl http://localhost:5001/healthz

# Create a link
curl -X POST http://localhost:5001/api/links \
  -H "Content-Type: application/json" \
  -d "{\"url\":\"https://google.com\",\"code\":\"google\"}"

# List all links
curl http://localhost:5001/api/links

# Get stats for a link
curl http://localhost:5001/api/links/google

# Test redirect (will redirect)
curl -L http://localhost:5001/google

# Delete a link
curl -X DELETE http://localhost:5001/api/links/google
```

## Stopping the Servers

If you need to stop the servers, you can use the Kiro process manager or press Ctrl+C in the terminals.

## Troubleshooting

**Frontend not loading?**
- Check if http://localhost:3000 is accessible
- Check if the frontend server is running

**Backend errors?**
- Check if PostgreSQL is running
- Verify database 'urls' exists
- Check backend logs for errors

**Can't create links?**
- Check browser console for errors
- Verify backend is running on port 5001
- Check CORS is enabled

**Redirects not working?**
- Make sure you're using the backend URL (http://localhost:5001/{code})
- Check if the link exists in the database

## Features Implemented ✅

- ✅ Create short links with optional custom codes
- ✅ URL validation
- ✅ Unique code validation (returns 409 on conflict)
- ✅ 302 redirects
- ✅ Click tracking (count + timestamp)
- ✅ Delete links
- ✅ Dashboard with search/filter
- ✅ Sortable table
- ✅ Stats page for each link
- ✅ Copy to clipboard
- ✅ Responsive UI with Tailwind CSS
- ✅ Health check endpoint
- ✅ Form validation and error states
- ✅ Loading and empty states
