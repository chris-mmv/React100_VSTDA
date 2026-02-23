# Firebase Setup Guide

Your todo app is now connected to Firebase! Follow these steps to complete the setup:

## 1. Get Your Firebase Credentials

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select an existing one
3. Click on **Project Settings** (gear icon)
4. Under **Your apps**, click **Web** to register a web app
5. Copy your Firebase config object

## 2. Set Up Your Environment Variables

1. Open `.env.local` in your project root
2. Replace the placeholder values with your Firebase credentials:

```
VITE_FIREBASE_API_KEY=your_actual_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_actual_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_actual_messaging_sender_id
VITE_FIREBASE_APP_ID=your_actual_app_id
```

**Important**: Never commit `.env.local` to git. It's already in your `.gitignore`.

## 3. Set Up Firestore Database

1. In Firebase Console, go to **Build** → **Firestore Database**
2. Click **Create Database**
3. Choose your location and click **Enable**
4. When asked about security rules, select **Start in test mode** (for development)

⚠️ **Important**: Test mode allows anyone to read/write. Before deployment, update your rules:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /todos/{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## 4. Restart Your App

After adding your credentials:

1. Stop your dev server
2. Run `npm run dev` again
3. Your todos will now sync with Firebase!

## Features

✅ **Real-time Sync**: Changes instantly sync across all devices
✅ **Cloud Backup**: Your todos are safely stored in the cloud
✅ **Add todos**: Create new todos with priority and completion date
✅ **Edit todos**: Update existing todos
✅ **Delete todos**: Remove todos
✅ **Mark complete**: Check off completed todos
✅ **Sort & Filter**: Sort by priority/date and show/hide completed todos

## Troubleshooting

**Missing environment variables error?**

- Make sure `.env.local` has the correct variable names (they must start with `VITE_`)
- Check that you've restarted the dev server after adding variables

**"Permission denied" errors?**

- Your Firestore security rules might be too restrictive
- Make sure you're in test mode or have proper authentication set up

**Todos not appearing?**

- Open your browser's DevTools (F12) to check the Console for errors
- Verify your Firebase credentials are correct in `.env.local`
- Check that the Firestore database was created and is accessible
