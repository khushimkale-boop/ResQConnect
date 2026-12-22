# ResQConnect – AI-Powered Emergency Communication and Safety Platform

## About the Project

ResQConnect is an emergency communication and safety platform designed to help people report emergencies, share safety updates, and access important emergency information through a centralized platform.

The project aims to improve emergency awareness and make emergency information easier to manage and access.

## Problem Statement

During emergencies, people may face difficulties reporting incidents, communicating their safety status, and receiving important updates.

ResQConnect provides a centralized platform to address these challenges.

## Key Features

- **Emergency SOS:** Users can submit emergency requests with their name, location, emergency type, priority, and description.
- **Emergency Dashboard:** Admins can view and manage submitted emergency requests.
- **AI-Style Emergency Analysis:** Rule-based keyword analysis helps categorize emergency descriptions and identify potential urgency.
- **Safety Check-ins:** Users can submit their current safety status and location.
- **Emergency Bulletins:** Admins can publish important announcements and warnings. Public users can view published bulletins.
- **Admin Authentication:** Supabase authentication provides admin login and logout.
- **Priority Management:** Emergency requests can be assigned different priority levels.
- **Status Management:** Admins can update emergency request statuses.

## Technologies Used

- React.js
- Vite
- Tailwind CSS
- Supabase
- JavaScript
- Git and GitHub
- Vercel

## How It Works

1. Users submit emergency requests through the SOS form.
2. Emergency information is stored in the Supabase database.
3. Rule-based analysis helps categorize emergency descriptions.
4. Users can submit safety check-ins.
5. Admins log in to access the emergency dashboard.
6. Admins manage emergency requests and publish bulletins.
7. Everyone can view published emergency bulletins.

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the Project Folder

```bash
cd ResQConnect
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root directory.

Add your Supabase project credentials:

```env
VITE_SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
```

Use your own Supabase project values. Never upload secret service-role keys or private credentials to GitHub.

### 5. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Live Demo

https://res-q-connect-wheat.vercel.app

## Future Improvements

- Real-time emergency notifications.
- Interactive emergency location maps.
- Improved emergency response coordination.
- More advanced emergency analysis.
- Better support for low-connectivity environments.

## Disclaimer

ResQConnect is a hackathon demonstration project. Its rule-based analysis is not a substitute for professional emergency assessment or emergency services. It does not provide verified emergency dispatch or guaranteed offline communication.

For emergencies in India, contact 112.

---

**Built with React, Supabase and Vite.**