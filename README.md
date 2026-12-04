# GoodTogether

A community-driven platform designed to bring people together through meaningful social activities and positive change.

GoodTogether helps people discover upcoming community events, organize social initiatives, connect with others, and participate in activities that make a difference.

🌐 **Live Website:** https://good-together-client.vercel.app

🔗 **Backend API:** https://goodtogether-server.onrender.com

📦 **Client Repository:** https://github.com/MahmudunNabi-N/GoodTogether-Client

⚙️ **Server Repository:** https://github.com/MahmudunNabi-N/GoodTogether-Server

---

## About the Project

GoodTogether is a full-stack community event platform where users can explore social impact activities, create their own events, and participate in initiatives that support their communities.

The frontend is built with Next.js and TypeScript, while Better Auth handles authentication and the Express backend provides the REST API.

## Features

### Authentication & User Management
- User registration with email and password.
- Secure user login and logout.
- Google OAuth sign-in support.
- Better Auth session management.
- Protected application pages.
- User profile management.

### Community Events
- Browse upcoming community events.
- Explore individual event details.
- Create new community events.
- Update events created by the logged-in user.
- Delete events created by the logged-in user.
- Join upcoming events.
- Prevent duplicate event registrations.
- View events joined by the current user.

### User Experience
- Responsive user interface.
- Modern and clean design.
- Dark and light theme support.
- Loading skeletons for better loading experiences.
- Toast notifications for user feedback.
- Custom error and not-found pages.
- Reusable UI components.

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | React framework |
| React 19 | UI library |
| TypeScript | Type safety |
| Tailwind CSS 4 | Styling |
| Better Auth | Authentication |
| MongoDB | Authentication database |
| Express.js | Backend REST API |
| Lucide React | Icons |
| React Hot Toast | Notifications |
| Vercel | Frontend deployment |
| Render | Backend deployment |

## Project Architecture

GoodTogether follows a separated client-server architecture.

```text
              GoodTogether
                    |
          +---------+---------+
          |                   |
      Client App          Server API
       Next.js              Express
          |                   |
          |                   |
     Better Auth          REST API
          |                   |
          +---------+---------+
                    |
                 MongoDB
```

- **Client:** Handles the user interface, navigation, authentication experience, and API communication.
- **Server:** Handles event operations, business logic, and protected API requests.
- **Database:** MongoDB stores authentication information, events, and participant registrations.

## Project Structure

```text
GoodTogether-Client/
│
├── public/
│
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── auth/
│   │   │       └── [...all]/
│   │   │           └── route.ts
│   │   │
│   │   ├── create-event/
│   │   │   └── page.tsx
│   │   │
│   │   ├── events/
│   │   │   ├── [id]/
│   │   │   │   └── page.tsx
│   │   │   └── page.tsx
│   │   │
│   │   ├── joined-events/
│   │   │   └── page.tsx
│   │   │
│   │   ├── login/
│   │   │   └── page.tsx
│   │   │
│   │   ├── manage-events/
│   │   │   ├── [id]/
│   │   │   │   └── page.tsx
│   │   │   └── page.tsx
│   │   │
│   │   ├── profile/
│   │   │   └── page.tsx
│   │   │
│   │   ├── register/
│   │   │   └── page.tsx
│   │   │
│   │   ├── error.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── loading.tsx
│   │   ├── not-found.tsx
│   │   └── page.tsx
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── auth-form.tsx
│   │   ├── event-card.tsx
│   │   ├── event-detail.tsx
│   │   ├── event-form.tsx
│   │   ├── event-grid.tsx
│   │   ├── event-manager.tsx
│   │   ├── event-skeleton.tsx
│   │   ├── footer.tsx
│   │   ├── navbar.tsx
│   │   ├── profile-form.tsx
│   │   ├── section-heading.tsx
│   │   ├── theme-provider.tsx
│   │   └── theme-toggle.tsx
│   │
│   └── lib/
│       ├── api.ts
│       ├── auth-client.ts
│       ├── auth.ts
│       ├── require-session.ts
│       ├── types.ts
│       └── utils.ts
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── next.config.ts
├── postcss.config.mjs
├── tsconfig.json
└── README.md
```

## Getting Started

### Prerequisites

Before running the project, make sure you have:

- Node.js 20.9 or later.
- npm.
- MongoDB Atlas account.
- Git.
- A running GoodTogether backend API.

### 1. Clone the Repository

```bash
git clone https://github.com/MahmudunNabi-N/GoodTogether-Client.git
```

### 2. Navigate to the Project Directory

```bash
cd GoodTogether-Client
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the project root.

Copy the configuration from `.env.example` and add your own credentials.

```env
# Frontend application URL
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Backend API URL
NEXT_PUBLIC_API_URL=http://localhost:5000/api

# Better Auth configuration
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_SECRET=your_secure_random_secret_at_least_32_characters

# MongoDB configuration
MONGODB_URL=your_mongodb_connection_string
MONGODB_DB_NAME=goodtogether

# Google OAuth credentials
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

**Security Notice:**

- Never commit `.env.local` or expose private credentials.
- Keep `BETTER_AUTH_SECRET`, `MONGODB_URL`, and `GOOGLE_CLIENT_SECRET` private.
- Only variables prefixed with `NEXT_PUBLIC_` are intended to be exposed to the browser.
- Use your own MongoDB connection string and OAuth credentials.

### 5. Run the Development Server

```bash
npm run dev
```

Open your browser and visit:

```text
http://localhost:3000
```

## Environment Variables

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_APP_URL` | Public URL of the frontend application |
| `NEXT_PUBLIC_API_URL` | Base URL of the Express backend API |
| `BETTER_AUTH_URL` | Base URL used by Better Auth |
| `BETTER_AUTH_SECRET` | Secret key used by Better Auth |
| `MONGODB_URL` | MongoDB connection string |
| `MONGODB_DB_NAME` | MongoDB database name |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret |

## Authentication

GoodTogether uses **Better Auth** for authentication and session management.

Supported authentication methods:

- Email and password registration.
- Email and password login.
- Google OAuth sign-in when Google credentials are configured.

The application uses Better Auth's JWT client plugin to obtain access tokens for protected backend API requests.

Authenticated API requests include:

```http
Authorization: Bearer YOUR_ACCESS_TOKEN
```

The backend verifies these tokens using the Better Auth JWKS endpoint.

## Backend API Integration

The frontend communicates with the Express backend through a centralized API utility.

API utility:

```text
src/lib/api.ts
```

The API helper supports:

- GET requests.
- POST requests.
- PATCH requests.
- DELETE requests.
- Automatic JSON headers.
- Authenticated requests with Bearer tokens.
- Centralized API error handling.

### Backend API Endpoints

Base URL:

```text
https://goodtogether-server.onrender.com/api
```

| Method | Endpoint | Description |
|---|---|---|
| GET | `/events` | Retrieve upcoming events |
| GET | `/events?limit=6` | Retrieve six upcoming events |
| GET | `/events/:id` | Retrieve event details |
| POST | `/events` | Create an event |
| GET | `/events/mine` | Retrieve events created by the user |
| PATCH | `/events/:id` | Update an event |
| DELETE | `/events/:id` | Delete an event |
| POST | `/events/:id/join` | Join an event |
| GET | `/events/joined` | Retrieve joined events |

## Application Routes

| Route | Description |
|---|---|
| `/` | Homepage |
| `/login` | User login |
| `/register` | User registration |
| `/events` | Browse community events |
| `/events/[id]` | Event details |
| `/create-event` | Create a new event |
| `/manage-events` | Manage personal events |
| `/manage-events/[id]` | Edit an event |
| `/joined-events` | View joined events |
| `/profile` | Manage user profile |

Some application pages require an authenticated user session.

## Deployment

The frontend is deployed on **Vercel**.

### Vercel Deployment Steps

1. Push the client project to GitHub.
2. Open [Vercel](https://vercel.com/).
3. Import the `GoodTogether-Client` repository.
4. Configure the environment variables.
5. Deploy the application.

### Production Environment Variables

Configure these variables in Vercel under:

**Project → Settings → Environment Variables**

```env
NEXT_PUBLIC_APP_URL=https://good-together-client.vercel.app

NEXT_PUBLIC_API_URL=https://goodtogether-server.onrender.com/api

BETTER_AUTH_URL=https://good-together-client.vercel.app

BETTER_AUTH_SECRET=your_private_better_auth_secret

MONGODB_URL=your_mongodb_connection_string

MONGODB_DB_NAME=goodtogether

GOOGLE_CLIENT_ID=your_google_client_id

GOOGLE_CLIENT_SECRET=your_google_client_secret
```

Use the Production environment for the deployed website.

After changing environment variables, redeploy the application so the new configuration is applied.

### Google OAuth Configuration

For Google sign-in, configure the OAuth credentials in Google Cloud Console.

The production callback URL is:

```text
https://good-together-client.vercel.app/api/auth/callback/google
```

Make sure the deployed application URL is included in the authorized origins and the callback URL is included in the authorized redirect URIs.

### Backend CORS Configuration

The Express backend must allow the deployed frontend origin.

Configure the backend's `CLIENT_URL` environment variable as:

```env
CLIENT_URL=https://good-together-client.vercel.app
```

The value must match the frontend origin exactly, without a trailing slash.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Check TypeScript types |

## Related Repository

**GoodTogether Server**

The backend repository contains the Express API, MongoDB integration, event management logic, and JWT verification.

https://github.com/MahmudunNabi-N/GoodTogether-Server

## Author

**Mahmudun Nabi Nahid**

- GitHub: https://github.com/MahmudunNabi-N

---

Built with Next.js, TypeScript, and Better Auth.

**GoodTogether — Bringing People Together for a Better Tomorrow.**