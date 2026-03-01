# Real-time Chat (Next.js + Firebase)

A real-time chat application built with **Next.js** and **Firebase Firestore**. Multiple users can join and chat in real time. Deploy to **Vercel** with zero config.

## Features

- Real-time messages via Firestore `onSnapshot`
- Send messages with user name and timestamp
- Simple name entry before joining
- Responsive layout, dark theme

## Setup

### 1. Firebase

1. Create a project at [Firebase Console](https://console.firebase.google.com/).
2. Enable **Firestore Database** (Create database → Start in **test mode** for development; lock rules for production).
3. Go to **Project settings** → **Your apps** → Add a web app and copy the config.
4. Copy `.env.local.example` to `.env.local` and fill in your values:

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:

```
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 2. Firestore rules (development)

In Firebase Console → Firestore → Rules, for quick testing you can use:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /messages/{document=**} {
      allow read, write: if true;
    }
  }
}
```

For production, restrict read/write to authenticated users or your own logic.

### 3. Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Deploy to Vercel

1. Push the project to GitHub (do not commit `.env.local`).
2. In [Vercel](https://vercel.com), import the repo.
3. In **Settings → Environment Variables**, add the same `NEXT_PUBLIC_*` variables from `.env.local`.
4. Deploy. Your chat will be live and shared across all users in real time.

## Tech

- **Next.js 14** (App Router)
- **Firebase** (Firestore)
- Hosting: **Vercel**
