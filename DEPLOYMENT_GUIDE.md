# 5 TR Moviez - Deployment Guide

This guide will help you deploy your movie website to the internet.

## 🚀 Quick Deployment Options

### Option 1: Netlify (Recommended - Easiest)
1. Go to [netlify.com](https://netlify.com)
2. Sign up for a free account
3. Click "Add new site" → "Deploy manually"
4. Drag and drop the `deployment` folder
5. Your site will be live in minutes!

### Option 2: Vercel
1. Go to [vercel.com](https://vercel.com)
2. Sign up for a free account
3. Click "New Project"
4. Upload the `deployment` folder
5. Deploy!

### Option 3: GitHub Pages
1. Create a GitHub repository
2. Upload files to the repository
3. Go to Settings → Pages
4. Select source branch
5. Your site will be at `username.github.io/repository-name`

### Option 4: Firebase Hosting
1. Install Firebase CLI: `npm install -g firebase-tools`
2. Run `firebase init hosting`
3. Run `firebase deploy`

## 📁 Deployment Files

The `deployment` folder contains:
- `index.html` - Main website
- `admin.html` - Admin dashboard
- `styles.css` - Main styles
- `admin-styles.css` - Admin styles
- `script.js` - Main JavaScript
- `admin-script.js` - Admin JavaScript
- `README.md` - Documentation

## 🌐 Custom Domain (Optional)

After deployment, you can add a custom domain:
1. Buy a domain from providers like Namecheap, GoDaddy
2. In your hosting platform, add the domain
3. Update DNS settings to point to your hosting

## 📱 Features After Deployment

- ✅ Beautiful black elegant theme
- ✅ Movie categories (Tamil, Telugu, Kannada, English)
- ✅ Admin dashboard with full controls
- ✅ Movie management (add, edit, delete)
- ✅ Download links management
- ✅ Analytics and statistics
- ✅ Banner customization
- ✅ Bulk operations
- ✅ Export/Import functionality
- ✅ Responsive design for mobile

## 🔐 Admin Access

- **URL**: `yoursite.com/admin.html`
- **Username**: `admin`
- **Password**: `admin123`

## 💾 Data Storage

- Uses browser localStorage
- Data persists between sessions
- Each user has their own data
- Admin can backup/restore data

## 🛠️ Maintenance

- No server required
- No database setup needed
- Pure HTML/CSS/JavaScript
- Easy to update by uploading new files

## 📞 Support

If you need help with deployment, check the hosting platform's documentation or contact their support.
