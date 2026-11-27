# 🔥 Firebase Setup Guide for Maple Men Admin

## Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Create a project"**
3. Name it: `maplemen-bookings`
4. Disable Google Analytics (optional for this use case)
5. Click **Create Project**

## Step 2: Enable Authentication

1. In Firebase Console, go to **Build** → **Authentication**
2. Click **Get Started**
3. Click **Email/Password** under Sign-in providers
4. Enable **Email/Password**
5. Click **Save**

## Step 3: Create Admin User

1. Still in Authentication, go to **Users** tab
2. Click **Add user**
3. Enter:
   - Email: `admin@maplemen.ca` (or your preferred email)
   - Password: Choose a strong password
4. Click **Add user**

## Step 4: Set Up Firestore Database

1. Go to **Build** → **Firestore Database**
2. Click **Create database**
3. Choose **Start in production mode**
4. Select a location (e.g., `us-east1` or closest to you)
5. Click **Enable**

## Step 5: Set Firestore Security Rules

1. In Firestore, go to **Rules** tab
2. Replace with these rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Bookings - anyone can create, only authenticated users can read/update/delete
    match /bookings/{document} {
      allow create: if true;
      allow read, update, delete: if request.auth != null;
    }
    
    // Subscribers - anyone can create, only authenticated users can read/delete
    match /subscribers/{document} {
      allow create: if true;
      allow read, delete: if request.auth != null;
    }
  }
}
```

3. Click **Publish**

## Step 6: Get Your Firebase Config

1. Go to **Project Settings** (gear icon) → **General**
2. Scroll down to **Your apps**
3. Click the **</>** (Web) icon
4. Register app with nickname: `maplemen-web`
5. Copy the `firebaseConfig` object:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "maplemen-bookings.firebaseapp.com",
  projectId: "maplemen-bookings",
  storageBucket: "maplemen-bookings.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
```

## Step 7: Update Your Code

Replace the placeholder `firebaseConfig` in these files:

1. **`index.html`** - Around line 255 (in the `<script type="module">` section)
2. **`admin.html`** - Around line 540 (in the `<script type="module">` section)

## Step 8: Deploy & Test

1. Deploy to Netlify:
   ```bash
   netlify deploy --prod
   ```

2. Test the booking form on your main site
3. Go to `https://themaplemen.ca/admin.html`
4. Login with the admin email/password you created
5. You should see bookings appear!

---

## 📁 File Structure

```
/Users/kelly/Desktop/asdf/
├── index.html          # Main website (with Firebase for forms)
├── admin.html          # Admin dashboard
├── scripts.js          # Other site scripts
├── styles.css          # Styles
└── FIREBASE_SETUP.md   # This guide
```

## 🔐 Admin Access

- URL: `https://themaplemen.ca/admin.html`
- Login: Your admin email/password from Step 3

## 🎯 Features

- ✅ View all bookings
- ✅ Filter by status (Pending, Confirmed, Completed, Cancelled)
- ✅ Update booking status
- ✅ Delete bookings
- ✅ View subscriber list
- ✅ Real-time updates (changes appear instantly)
- ✅ Email notifications still work via Web3Forms

## 🚨 Important Security Notes

1. **Never share** your Firebase config publicly (it's okay in client-side code, but security rules protect your data)
2. **Keep your admin password secure**
3. The security rules ensure only authenticated admins can read/modify data
4. Anyone can submit bookings (as intended)

## 💡 Need Help?

If something isn't working:
1. Check browser console for errors (F12 → Console)
2. Verify Firebase config is correct
3. Make sure Firestore security rules are published
4. Ensure Authentication is enabled
