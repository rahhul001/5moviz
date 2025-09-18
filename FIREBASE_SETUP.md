# Firebase Setup Guide for 5 TR Moviez

This guide will help you set up Firebase for cross-device synchronization.

## 🚀 Quick Setup (5 minutes)

### Step 1: Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Enter project name: `moviez-5tr` (or any name you like)
4. Disable Google Analytics (optional)
5. Click "Create project"

### Step 2: Enable Realtime Database
1. In your Firebase project, click "Realtime Database" in the left menu
2. Click "Create Database"
3. Choose "Start in test mode" (for now)
4. Select a location (choose closest to your users)
5. Click "Done"

### Step 3: Get Your Configuration
1. Click the gear icon ⚙️ next to "Project Overview"
2. Click "Project settings"
3. Scroll down to "Your apps" section
4. Click the web icon `</>`
5. Enter app name: `moviez-web`
6. Click "Register app"
7. Copy the configuration object

### Step 4: Update Your Website
1. Open `firebase-config.js` in your deployment folder
2. Replace the placeholder config with your actual config:

```javascript
const firebaseConfig = {
    apiKey: "your-actual-api-key",
    authDomain: "your-project-id.firebaseapp.com",
    databaseURL: "https://your-project-id-default-rtdb.firebaseio.com",
    projectId: "your-project-id",
    storageBucket: "your-project-id.appspot.com",
    messagingSenderId: "your-actual-sender-id",
    appId: "your-actual-app-id"
};
```

### Step 5: Update Your HTML Files
Add these script tags to both `index.html` and `admin.html` BEFORE your other scripts:

```html
<!-- Add these BEFORE your other scripts -->
<script type="module" src="https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js"></script>
<script type="module" src="https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js"></script>
<script type="module" src="firebase-config.js"></script>
<script src="cloud-database.js"></script>
```

### Step 6: Redeploy Your Website
1. Upload the updated files to your hosting platform
2. Test on multiple devices
3. Data should now sync across all devices!

## 🔒 Security Rules (Important!)

After setup, update your database rules:

1. Go to Realtime Database → Rules
2. Replace the rules with:

```json
{
  "rules": {
    "movies": {
      ".read": true,
      ".write": true
    },
    "banner": {
      ".read": true,
      ".write": true
    },
    "downloadStats": {
      ".read": true,
      ".write": true
    },
    "settings": {
      ".read": true,
      ".write": true
    }
  }
}
```

3. Click "Publish"

## ✅ Benefits After Setup

- ✅ **Cross-device sync**: Changes on one device appear on all devices
- ✅ **Real-time updates**: Changes appear instantly
- ✅ **Backup**: Data is stored in the cloud
- ✅ **Free**: Firebase has generous free limits
- ✅ **Reliable**: Google's infrastructure

## 🆘 Troubleshooting

**Problem**: Data not syncing
**Solution**: Check browser console for errors, verify Firebase config

**Problem**: Permission denied
**Solution**: Update database rules (see Security Rules section)

**Problem**: Still using localStorage
**Solution**: Make sure firebase-config.js and cloud-database.js are loaded

## 📱 Test Cross-Device Sync

1. Open your website on Device 1
2. Add a movie in admin panel
3. Open your website on Device 2
4. The movie should appear automatically!

## 💡 Pro Tips

- Firebase free tier supports 100 concurrent connections
- Data is automatically backed up
- You can view/edit data in Firebase Console
- Setup takes only 5 minutes!

Your movie website will now work perfectly across all devices! 🎉
