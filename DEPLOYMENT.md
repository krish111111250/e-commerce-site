# EasyHome Deployment Guide

## 🚀 Deploy Your EasyHome Application Live

Follow these steps to deploy your full-stack e-commerce application:

---

## Step 1: Deploy Backend to Render

### 1.1 Sign up for MongoDB Atlas (Database)
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for a free account
3. Create a new cluster (M0 Free tier)
4. Click "Connect" → "Connect your application"
5. Copy the connection string (looks like: `mongodb+srv://...`)
6. Replace `<password>` with your database password

### 1.2 Deploy Backend on Render
1. Go to https://render.com and sign up
2. Click "New +" → "Web Service"
3. Connect your GitHub repository: `https://github.com/krish111111250/e-commerce-site`
4. Configure the service:
   - **Name**: easyhome-backend
   - **Region**: Choose closest to your location
   - **Branch**: main
   - **Root Directory**: `backend`
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free

5. Add Environment Variables (Click "Advanced" → "Add Environment Variable"):
   ```
   MONGO_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_random_secret_key_here_change_this
   PORT=5001
   NODE_ENV=production
   ```

6. Click "Create Web Service"
7. Wait for deployment (5-10 minutes)
8. Copy your backend URL (e.g., `https://easyhome-backend.onrender.com`)

---

## Step 2: Update Frontend API URLs

You need to update all API calls in the frontend to point to your deployed backend:

### Files to update:
1. `frontend/js/login.js` - Line 11
2. `frontend/js/catalog.js` - Line 15
3. `frontend/js/product-details.js` - Line 16
4. `frontend/signup.html` - Line 252

**Change:**
```javascript
fetch('http://localhost:5001/api/auth/login', ...)
```

**To:**
```javascript
fetch('https://easyhome-backend.onrender.com/api/auth/login', ...)
```

Replace `easyhome-backend.onrender.com` with your actual Render backend URL.

---

## Step 3: Deploy Frontend to Vercel

### 3.1 Install Vercel CLI (Optional)
```bash
npm install -g vercel
```

### 3.2 Deploy via Vercel Dashboard (Easiest)
1. Go to https://vercel.com and sign up
2. Click "Add New" → "Project"
3. Import your GitHub repository: `https://github.com/krish111111250/e-commerce-site`
4. Configure:
   - **Framework Preset**: Other
   - **Root Directory**: `frontend`
   - **Build Command**: (leave empty)
   - **Output Directory**: (leave empty)
5. Click "Deploy"
6. Wait 2-3 minutes
7. Your site will be live at: `https://your-project-name.vercel.app`

### 3.3 Deploy via CLI (Alternative)
```bash
cd frontend
vercel
# Follow the prompts:
# - Setup and deploy? Y
# - Scope: Your account
# - Link to existing project? N
# - Project name: easyhome
# - Directory: ./
# - Override settings? N
```

---

## Step 4: Seed the Database

After your backend is deployed:

1. Update `backend/seed.js`:
   - Make sure it uses `process.env.MONGO_URI`

2. Run seed script locally (pointing to production DB):
   ```bash
   cd backend
   MONGO_URI="your_atlas_connection_string" node seed.js
   ```

Or create a temporary endpoint to seed data (recommended for ease):
- Add this to `backend/server.js`:
```javascript
// Temporary seed endpoint (remove after use!)
app.get('/api/seed-data', async (req, res) => {
    // Paste your seed.js logic here
    res.json({ message: 'Database seeded!' });
});
```

---

## Step 5: Test Your Live Application

1. Visit your Vercel URL: `https://your-project-name.vercel.app`
2. Test the following:
   - ✅ Sign up for a new account
   - ✅ Login with your credentials
   - ✅ Browse product catalog
   - ✅ View product details
   - ✅ Update your profile

---

## Environment Variables Summary

### Backend (.env on Render)
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/easyhome
JWT_SECRET=a_very_secure_random_secret_key_change_this_123456
PORT=5001
NODE_ENV=production
```

### Frontend (Update in code)
Change all `localhost:5001` to your Render backend URL

---

## Troubleshooting

### Backend won't start
- Check Render logs for errors
- Verify MONGO_URI is correct
- Ensure all environment variables are set

### Frontend doesn't connect to backend
- Verify you updated ALL API URLs in frontend code
- Check browser console for CORS errors
- Ensure backend is running (visit backend URL directly)

### Database connection fails
- Check MongoDB Atlas IP whitelist (allow 0.0.0.0/0 for now)
- Verify connection string password is correct
- Ensure cluster is running

---

## 🎉 Congratulations!

Your EasyHome e-commerce platform is now live!

**Share your links:**
- Frontend: `https://your-project.vercel.app`
- Backend API: `https://easyhome-backend.onrender.com`

---

## Next Steps (Optional)

1. **Custom Domain**: Add your own domain in Vercel settings
2. **HTTPS**: Both Vercel and Render provide free SSL
3. **Monitoring**: Set up error tracking with Sentry
4. **Analytics**: Add Google Analytics
5. **Payment**: Integrate Stripe/PayPal for payments

---

## Need Help?

If you encounter issues, check:
1. Render deployment logs
2. Browser console errors (F12)
3. Network tab for failed API calls

Good luck! 🚀
