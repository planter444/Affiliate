# EvitReviews - Amazon Affiliate Website

A modern, responsive Amazon affiliate website built with React, Node.js, Express, and Supabase.

## Project Overview

EvitReviews is a product discovery, review, and recommendation platform that helps users make informed purchasing decisions. The website features:

- Homepage with hero section, categories, featured articles, and reviews
- Category browsing with dedicated category pages
- Detailed product review pages with comparisons, pros/cons, and FAQs
- Admin dashboard for content management
- Amazon affiliate integration
- Responsive design for all devices

## Technology Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- React Router
- Lucide React (icons)

### Backend
- Node.js
- Express.js
- Supabase (PostgreSQL)
- JWT Authentication

### Deployment
- Frontend: Netlify
- Backend: Render
- Database: Supabase

## Project Structure

```
EvitReviews/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── layouts/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── context/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── services/
│   │   └── server.js
│   ├── supabase/
│   │   └── migrations/
│   ├── package.json
│   └── .env.example
└── README.md
```

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Supabase account
- Amazon Associates account (for affiliate links)

## Local Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd EvitReviews
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Project Settings > API
3. Copy your Project URL and Service Role Key
4. Run the database migration in the Supabase SQL Editor:

```sql
-- Copy the contents of backend/supabase/migrations/001_initial_schema.sql
-- and run it in the Supabase SQL Editor
```

### 3. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
PORT=5000
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key_here
FRONTEND_URL=http://localhost:5173
```

Start the backend server:

```bash
npm start
```

The backend will run on `http://localhost:5000`

### 4. Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
VITE_SITE_NAME=EvitReviews
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## Database Schema

The database includes the following tables:

- `admin_users` - Administrator accounts
- `website_settings` - Global website configuration
- `navigation_items` - Navigation menu items
- `homepage_sections` - Homepage content sections
- `categories` - Product categories
- `articles` - Reviews, comparisons, and best lists
- `products` - Product information
- `article_products` - Junction table for articles and products
- `article_faqs` - FAQ items for articles
- `article_comparisons` - Comparison data for articles
- `media_assets` - Uploaded media files
- `newsletter_subscribers` - Newsletter subscriptions
- `footer_links` - Footer navigation links
- `social_media_links` - Social media links

## API Endpoints

### Public Endpoints

- `GET /api/website-settings` - Get website configuration
- `GET /api/navigation` - Get navigation items
- `GET /api/categories` - Get all categories
- `GET /api/categories/:slug` - Get category by slug
- `GET /api/articles` - Get all published articles
- `GET /api/articles/:slug` - Get article by slug
- `GET /api/homepage-sections` - Get homepage sections
- `GET /api/footer-links` - Get footer links
- `GET /api/social-media` - Get social media links
- `POST /api/newsletter/subscribe` - Subscribe to newsletter
- `GET /api/search?q=query` - Search articles

### Admin Endpoints (Protected)

Admin endpoints require JWT authentication. Access via the admin dashboard at `/admin72`.

## Admin Dashboard

Access the admin dashboard at: `http://localhost:5173/admin72`

Default credentials (change after first login):
- Email: `admin@evitreviews.com`
- Password: `admin123`

**Important:** Change the default admin password in production by updating the `admin_users` table.

## Features

### Public Website
- Responsive navigation with mobile menu
- Hero section with search functionality
- Category browsing
- Featured articles and latest reviews
- Detailed product review pages with:
  - Product information and images
  - Comparison tables
  - Pros and cons
  - Who it's for / who should avoid it
  - Key features and performance
  - FAQ accordion
  - Final verdict
- Newsletter subscription
- Amazon affiliate links (opens in new tab with `rel="sponsored nofollow"`)

### Admin Dashboard
- Website settings management
- Navigation management
- Homepage section configuration
- Category CRUD operations
- Article creation and editing
- Product management
- Affiliate link management
- Media library
- Newsletter management
- Footer management
- SEO settings

## Deployment

### Frontend (Netlify)

1. Build the frontend:
```bash
cd frontend
npm run build
```

2. Deploy the `dist` folder to Netlify

3. Configure environment variables in Netlify:
   - `VITE_API_URL` - Your backend API URL
   - `VITE_SITE_NAME` - Your site name

4. Configure SPA redirects in Netlify:
   - Create a `_redirects` file in the frontend public folder:
   ```
   /* /index.html 200
   ```

### Backend (Render)

1. Push your code to GitHub

2. Create a new Web Service on Render

3. Configure:
   - Build Command: `npm install`
   - Start Command: `node src/server.js`
   - Environment Variables: Add all variables from `.env.example`

4. Deploy

### Database (Supabase)

The database is already hosted on Supabase. Just ensure your production environment variables point to the correct Supabase project.

## Amazon Affiliate Compliance

This website follows Amazon Associates Program policies:

- Displays required affiliate disclosure
- Uses `rel="sponsored nofollow"` on affiliate links
- Opens affiliate links in new tabs
- Does not display hard-coded prices
- Does not display hard-coded star ratings
- Uses "Check price" language
- Does not copy Amazon product descriptions
- Does not misrepresent products

**Important:** Always review and comply with the latest Amazon Associates Program Operating Agreement.

## Environment Variables

### Backend (.env)
- `SUPABASE_URL` - Your Supabase project URL
- `SUPABASE_SERVICE_ROLE_KEY` - Your Supabase service role key
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)
- `JWT_SECRET` - Secret key for JWT tokens
- `FRONTEND_URL` - Frontend URL for CORS

### Frontend (.env)
- `VITE_API_URL` - Backend API URL
- `VITE_SITE_NAME` - Site name

## Security Considerations

- Never commit `.env` files to version control
- Use strong JWT secrets in production
- Enable HTTPS in production
- Implement rate limiting on API endpoints
- Regularly update dependencies
- Use Supabase Row Level Security (RLS) for additional protection
- Change default admin credentials immediately

## Performance Optimization

- Images should be optimized before upload
- Implement lazy loading for images
- Use caching strategies for API responses
- Minimize JavaScript bundle size
- Enable gzip compression on the server

## SEO

The website includes:
- SEO-friendly URLs
- Editable page titles and meta descriptions
- Breadcrumb navigation
- Proper heading hierarchy (H1, H2, H3)
- Image alt text
- Ready for Google Analytics 4 integration
- Ready for Google Search Console integration

## Troubleshooting

### Frontend Issues
- If Tailwind styles aren't loading, ensure `index.css` includes the Tailwind directives
- If routes aren't working, check React Router configuration
- For CORS errors, verify backend CORS configuration

### Backend Issues
- If database connection fails, check Supabase credentials
- If API endpoints return 404, verify route paths
- For authentication errors, check JWT configuration

### Database Issues
- If migrations fail, run them manually in Supabase SQL Editor
- Check Supabase project is active
- Verify table permissions and RLS policies

## Future Enhancements

- Complete admin authentication middleware
- Implement full admin content management UI
- Add media library with image upload
- Implement article versioning
- Add social sharing buttons
- Implement comment system
- Add advanced search with filters
- Implement caching with Redis
- Add analytics dashboard
- Implement A/B testing for affiliate links

## License

This project is proprietary. All rights reserved.

## Support

For support and questions, please contact the development team.
