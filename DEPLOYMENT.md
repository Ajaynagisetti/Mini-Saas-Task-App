# Deployment Guide: Vercel + Render

## Part 1: Prepare for GitHub

1. **Initialize Git** (if not already done):
   ```bash
   cd c:\Users\umama\OneDrive\Desktop\Resigster
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **Create GitHub Repository**:
   - Go to [github.com/new](https://github.com/new)
   - Create a new repo named `Register` (or similar)
   - Copy the commands to push your code:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/Register.git
   git branch -M main
   git push -u origin main
   ```

---

## Part 2: Deploy Backend to Render

### Step 1: Connect GitHub to Render
1. Go to [render.com](https://render.com)
2. Sign up with GitHub
3. Click **"New +"** → **"Web Service"**
4. Select your GitHub repository
5. Choose the `backend` directory

### Step 2: Configure Backend
- **Name**: `register-backend` (or your choice)
- **Environment**: `Node`
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Plan**: Free (or paid if needed)

### Step 3: Add Environment Variables
In Render dashboard, go to **Environment** section and add:
```
DB_HOST=your_planetscale_host
DB_USER=your_planetscale_user
DB_PASSWORD=your_planetscale_password
DB_NAME=sample
PORT=3000
JWT_SECRET=your_super_secret_key_12345
```

**Note**: Get these from PlanetScale (see Part 3)

### Step 4: Deploy
- Click **"Create Web Service"**
- Wait for deployment (~2-3 minutes)
- Copy your Render URL: `https://your-backend.onrender.com`

---

## Part 3: Set Up MySQL Database on PlanetScale

### Option A: Free MySQL (PlanetScale)
1. Go to [planetscale.com](https://planetscale.com)
2. Sign up (free tier available)
3. Click **"Create a database"** → name it `sample`
4. Get your credentials (Connection String)
5. Extract: `host`, `username`, `password`

### Option B: Use Render's MySQL (paid)
- In Render, create a MySQL database instead
- Use the provided connection details

---

## Part 4: Deploy Frontend to Vercel

### Step 1: Deploy with Vercel
1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click **"Import Project"**
4. Select your GitHub repository
5. Configure:
   - **Root Directory**: `frontend`
   - **Framework Preset**: `Create React App`

### Step 2: Add Environment Variables
Before deploying, add:
- **Name**: `REACT_APP_API_URL`
- **Value**: `https://your-backend.onrender.com` (your Render backend URL)

### Step 3: Deploy
- Click **"Deploy"**
- Wait for build (~1-2 minutes)
- Your app will be live at: `https://your-app.vercel.app`

---

## Part 5: Update Backend in Render (IMPORTANT)

Once your Vercel URL is ready, update the Render environment variable:

1. Go to Render dashboard → Your backend service
2. Go to **Environment** 
3. Update any CORS settings if needed (should work with current setup)
4. Redeploy: Click **"Manual Deploy"**

---

## Testing

1. **Login Page**: `https://your-app.vercel.app/login`
2. **Register**: `https://your-app.vercel.app/register`
3. **Check Logs**:
   - Render: View real-time logs in dashboard
   - Vercel: Check build logs in deployment details

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| CORS errors | Add Vercel URL to CORS in backend |
| 404 on API calls | Check `REACT_APP_API_URL` matches Render backend URL |
| Database connection fails | Verify DB credentials in Render environment |
| Build fails | Check `npm install` works locally first |

---

## Cost Summary (Free Tier)

| Service | Free Tier | Cost |
|---------|-----------|------|
| **Vercel** | ✅ Yes | Free |
| **Render** | ✅ Yes (15 min spindown) | Free/$7/month |
| **PlanetScale** | ✅ Yes | Free with limitations |

---

## Quick Deploy Checklist

- [ ] Code pushed to GitHub
- [ ] Backend connected to Render
- [ ] Database created on PlanetScale
- [ ] Render env vars set correctly
- [ ] Frontend connected to Vercel
- [ ] `REACT_APP_API_URL` set to Render backend
- [ ] Both services deployed
- [ ] Test login/register works

---

**Need Help?**
- Render Docs: [render.com/docs](https://render.com/docs)
- Vercel Docs: [vercel.com/docs](https://vercel.com/docs)
- PlanetScale Docs: [planetscale.com/docs](https://planetscale.com/docs)
