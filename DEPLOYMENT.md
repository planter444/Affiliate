# EvitReviews Deployment Guide

This guide will walk you through deploying the EvitReviews website online using Netlify (frontend), Render (backend), and Supabase (database).

## Prerequisites

Before starting, ensure you have:
- A GitHub account
- A Supabase account ([supabase.com](https://supabase.com))
- A Render account ([render.com](https://render.com))
- A Netlify account ([netlify.com](https://netlify.com))
- Git installed on your local machine

---

## Step 1: Set Up Supabase

### 1.1 Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign up/log in
2. Click **"New Project"**
3. Fill in the project details:
   - **Name**: `evitreviews` (or your preferred name)
   - **Database Password**: Generate a strong password and save it securely
   - **Region**: Choose a region closest to your target audience
4. Click **"Create new project"**
5. Wait for the project to be provisioned (2-3 minutes)

### 1.2 Get Supabase Credentials

1. Go to **Project Settings** (gear icon in left sidebar)
2. Click **API** in the left menu
3. Copy the following values (you'll need them later):
   - **Project URL** (starts with `https://`)
   - **service_role** key (under "Project API keys")

⚠️ **Important**: Never share the `service_role` key publicly. It gives full admin access to your database.

### 1.3 Run Database Migration

1. In Supabase, click **SQL Editor** in the left sidebar
2. Click **"New Query"**
3. Copy the entire contents of `backend/supabase/migrations/001_initial_schema.sql`
4. Paste it into the SQL Editor
5. Click **"Run"** (or press `Ctrl+Enter`)
6. Verify that all tables were created successfully

### 1.4 Change Default Admin Password

The migration creates a default admin user. You should change the password immediately:

1. In the SQL Editor, run this query:

```sql
-- Update the default admin password
-- Replace 'your_new_password_hash' with a bcrypt hash of your new password
-- You can generate one at: https://bcrypt-generator.com/
UPDATE admin_users
SET password_hash = '$2a$10$your_new_hashed_password_here'
WHERE email = 'admin@evitreviews.com';
```

Or better yet, create a new admin user:

```sql
-- Create a new admin user
-- Replace with your email and a bcrypt hash of your password
INSERT INTO admin_users (email, password_hash, name, role)
VALUES ('your-email@example.com', '$2a$10$your_hashed_password', 'Your Name', 'admin');
```

---

## Step 2: Push Code to GitHub

### 2.1 Initialize Git Repository

If you haven't already:

```bash
cd EvitReviews
git init
git add .
git commit -m "Initial commit"
```

### 2.2 Create GitHub Repository

1. Go to [github.com](https://github.com) and log in
2. Click the **+** icon in the top-right corner
3. Select **"New repository"**
4. Name it `evitreviews` (or your preferred name)
5. Make it **Private** (recommended)
6. Click **"Create repository"**

### 2.3 Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/evitreviews.git
git branch -M main
git push -u origin main
```

---

## Step 3: Deploy Backend to Render

### 3.1 Create Render Account

1. Go to [render.com](https://render.com) and sign up/log in
2. Connect your GitHub account when prompted

### 3.2 Create Web Service

1. Click **"New +"** in the top-right corner
2. Select **"Web Service"**
3. Under **"Connect a repository"**:
   - Select your `evitreviews` repository
   - Click **"Connect"**

### 3.3 Configure Build & Deploy Settings

**Name**: `evitreviews-backend`

**Region**: Choose the same region as your Supabase project

**Branch**: `main`

**Runtime**: `Node`

**Build Command**:
```
cd backend && npm install
```

**Start Command**:
```
cd backend && node src/server.js
```

### 3.4 Add Environment Variables

Scroll down to **"Advanced"** > **"Environment Variables"** and add:

| Key | Value |
|-----|-------|
| `SUPABASE_URL` | Your Supabase Project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Your Supabase service_role key |
| `JWT_SECRET` | Generate a random string (use: `openssl rand -base64 32`) |
| `FRONTEND_URL` | `https://your-netlify-site.netlify.app` (update after frontend deployment) |
| `NODE_ENV` | `production` |
| `PORT` | `10000` |

⚠️ **Important**: Keep these values secure. Don't commit them to GitHub.

### 3.5 Deploy

1. Click **"Create Web Service"**
2. Wait for the deployment to complete (2-5 minutes)
3. Once deployed, you'll see a URL like: `https://evitreviews-backend.onrender.com`
4. Copy this URL - you'll need it for the frontend configuration

### 3.6 Test Backend

1. Visit your backend URL in a browser
2. Go to `/health` endpoint: `https://evitreviews-backend.onrender.com/health`
3. You should see: `{"status":"ok","message":"Server is running"}`

---

## Step 4: Deploy Frontend to Netlify

### 4.1 Create Netlify Account

1. Go to [netlify.com](https://netlify.com) and sign up/log in
2. Connect your GitHub account when prompted

### 4.2 Add New Site

1. Click **"Add new site"** > **"Import an existing project"**
2. Select your `evitreviews` repository
3. Click **"Import site"**

### 4.3 Configure Build Settings

**Build Command**:
```
cd frontend && npm run build
```

**Publish directory**:
```
frontend/dist
```

### 4.4 Add Environment Variables

Scroll down to **"Site configuration"** > **"Environment variables"** and add:

| Key | Value |
|-----|-------|
| `VITE_API_URL` | Your backend URL with `/api` suffix (e.g., `https://evitreviews-backend.onrender.com/api`) |
| `VITE_SITE_NAME` | `EvitReviews` (or your site name) |

### 4.5 Deploy

1. Click **"Deploy site"**
2. Wait for the deployment to complete (1-2 minutes)
3. Once deployed, you'll see a URL like: `https://clever-name-123456.netlify.app`
4. You can change this to a custom domain in **Site settings** > **"Domain management"**

### 4.6 Update Backend CORS

1. Go back to your Render dashboard
2. Edit your backend service
3. Update the `FRONTEND_URL` environment variable with your actual Netlify URL
4. Render will automatically redeploy with the new configuration

---

## Step 5: Configure Custom Domain (Optional)

### 5.1 Purchase a Domain

Buy a domain from a registrar like:
- Namecheap
- GoDaddy
- Google Domains
- Cloudflare Registrar

### 5.2 Configure Domain in Netlify

1. Go to your Netlify site dashboard
2. Click **"Domain management"**
3. Click **"Add custom domain"**
4. Enter your domain (e.g., `evitreviews.com`)
5. Follow the DNS instructions provided by Netlify

### 5.3 Update Environment Variables

Update the `FRONTEND_URL` in Render to use your custom domain.

---

## Step 6: Configure Amazon Affiliate Links

### 6.1 Get Amazon Associates Account

1. Apply for the Amazon Associates program at [affiliate-program.amazon.com](https://affiliate-program.amazon.com)
2. Once approved, you'll get your unique affiliate tracking ID

### 6.2 Update Affiliate Links

In your Supabase database, update the `products` table with your actual Amazon affiliate URLs:

```sql
-- Example: Update product with affiliate link
UPDATE products
SET affiliate_url = 'https://www.amazon.com/dp/PRODUCT_ID?tag=YOUR_ASSOCIATE_ID'
WHERE id = 'product-uuid';
```

You can do this through the Supabase dashboard:
1. Go to **Table Editor**
2. Select the `products` table
3. Edit the `affiliate_url` column for each product

---

## Step 7: Post-Deployment Checklist

### 7.1 Test All Features

- [ ] Homepage loads correctly
- [ ] Navigation menu works
- [ ] Categories page displays
- [ ] Individual category pages work
- [ ] Product review pages display
- [ ] Affiliate links open in new tab
- [ ] Affiliate links have `rel="sponsored nofollow"`
- [ ] Newsletter subscription form works
- [ ] Admin login at `/admin72` works
- [ ] Admin dashboard loads

### 7.2 Security Check

- [ ] Default admin password changed
- [ ] Environment variables are not exposed
- [ ] HTTPS is enabled (automatic on Netlify/Render)
- [ ] Supabase Row Level Security (RLS) is configured (optional but recommended)

### 7.3 SEO Check

- [ ] Page titles are set correctly
- [ ] Meta descriptions are present
- [ ] Open Graph tags are implemented
- [ ] XML sitemap is generated (future enhancement)
- [ ] Robots.txt is configured (future enhancement)

### 7.4 Performance Check

- [ ] Images are optimized
- [ ] Page load time is under 3 seconds
- [ ] Mobile responsiveness works
- [ ] No console errors

---

## Step 8: Monitor and Maintain

### 8.1 Set Up Monitoring

- **Render**: Monitor backend logs and error rates
- **Netlify**: Monitor build status and deploy logs
- **Supabase**: Monitor database usage and slow queries

### 8.2 Regular Backups

Supabase automatically creates daily backups, but you should:
- Regularly export your database
- Keep backups of important content
- Document any custom configurations

### 8.3 Update Dependencies

Regularly update dependencies to stay secure:

```bash
# Backend
cd backend
npm update

# Frontend
cd frontend
npm update
```

---

## Troubleshooting

### Backend won't start

**Error**: `Cannot connect to database`

**Solution**:
- Verify Supabase URL and key are correct
- Check Supabase project is active (not paused)
- Ensure database migration was run successfully

### Frontend can't connect to backend

**Error**: CORS errors or network errors

**Solution**:
- Verify `VITE_API_URL` is correct in Netlify
- Check `FRONTEND_URL` matches your Netlify domain in Render
- Ensure backend is running and accessible

### Environment variables not working

**Error**: Values are not being loaded

**Solution**:
- Verify variable names match exactly (case-sensitive)
- Redeploy after changing environment variables
- Check for typos in the values

### Supabase connection issues

**Error**: Timeouts or connection refused

**Solution**:
- Check Supabase project status
- Verify you're using the correct region
- Check Supabase service status at [status.supabase.com](https://status.supabase.com)

---

## Cost Estimates

### Free Tier Limits

**Netlify** (Free tier):
- 100GB bandwidth/month
- 300 build minutes/month
- Unlimited sites

**Render** (Free tier):
- 750 hours/month (enough for one service)
- Spins down after 15 minutes of inactivity
- Cold starts may take 30-60 seconds

**Supabase** (Free tier):
- 500MB database storage
- 1GB file storage
- 2GB bandwidth/month
- 50,000 API requests/month

### Recommended Paid Plans

For production use, consider:

- **Netlify Pro**: $19/month (no build limits, team features)
- **Render Standard**: $7/month (no spin-down, faster cold starts)
- **Supabase Pro**: $25/month (8GB database, 100GB storage)

---

## Next Steps

After deployment, you can:

1. **Add real content** through the admin dashboard
2. **Integrate email marketing** for newsletter (Mailchimp, ConvertKit, etc.)
3. **Set up analytics** (Google Analytics 4, Google Search Console)
4. **Configure CDN** for faster image delivery
5. **Implement caching** (Redis) for better performance
6. **Add social sharing** buttons
7. **Implement comments** system
8. **Set up automated backups**

---

## Support

If you encounter issues:

1. Check the logs in Render and Netlify
2. Review the Supabase dashboard for database issues
3. Consult the documentation:
   - [Netlify Docs](https://docs.netlify.com)
   - [Render Docs](https://render.com/docs)
   - [Supabase Docs](https://supabase.com/docs)

---

## Security Best Practices

1. **Never commit** `.env` files to GitHub
2. **Use strong** passwords and JWT secrets
3. **Enable 2FA** on all accounts (GitHub, Netlify, Render, Supabase)
4. **Regularly update** dependencies
5. **Monitor** for suspicious activity
6. **Use HTTPS** (automatic on these platforms)
7. **Implement rate limiting** on API endpoints (future enhancement)
8. **Enable Supabase RLS** for additional database security

---

## Summary

Your EvitReviews website is now live! Here's what you have:

- ✅ Frontend deployed on Netlify
- ✅ Backend API deployed on Render
- ✅ Database hosted on Supabase
- ✅ Amazon affiliate integration ready
- ✅ Admin dashboard at `/admin72`

Remember to:
- Change default admin credentials
- Add your Amazon affiliate links
- Add real content through the admin
- Monitor performance and security
- Keep dependencies updated

Congratulations on deploying your EvitReviews website! 🎉
