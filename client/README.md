# WebChat Frontend

A modern web chat application built with Next.js 14, featuring authentication, real-time messaging, and a beautiful UI.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Data Fetching**: TanStack Query (React Query)
- **Form Handling**: React Hook Form
- **Validation**: Zod
- **HTTP Client**: Axios

## Features

- ✅ User Authentication (Login/Register)
- ✅ JWT Token Management with Auto-Refresh
- ✅ Protected Routes
- ✅ Persistent Auth State (localStorage)
- ✅ Form Validation with Zod
- ✅ Error Handling
- ✅ Loading States
- ✅ Responsive Design
- ✅ Dark Mode Support

## Project Structure

```
client/
├── app/
│   ├── login/          # Login page
│   ├── register/       # Register page
│   ├── chat/           # Chat page (protected)
│   ├── layout.tsx      # Root layout with QueryProvider
│   └── page.tsx        # Home/landing page
├── components/
│   └── auth/
│       ├── LoginForm.tsx
│       └── RegisterForm.tsx
├── lib/
│   ├── api/
│   │   ├── axios.ts        # Axios instance with interceptors
│   │   └── auth.api.ts     # Auth API endpoints
│   ├── hooks/
│   │   └── useAuth.ts      # Custom auth hook
│   ├── providers/
│   │   └── QueryProvider.tsx  # TanStack Query provider
│   ├── schemas/
│   │   └── auth.schema.ts  # Zod validation schemas
│   ├── store/
│   │   └── auth.store.ts   # Zustand auth store
│   └── types/
│       └── auth.types.ts   # TypeScript types
├── middleware.ts       # Next.js middleware for route protection
└── .env.local         # Environment variables
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Backend server running on http://localhost:5000

### Installation

1. Install dependencies:

```bash
npm install
```

2. Create a `.env.local` file (copy from `.env.local.example`):

```bash
NEXT_PUBLIC_API_URL=http://localhost:5000
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Authentication

The app includes a complete authentication system:

1. **Register**: Create a new account at `/register`
2. **Login**: Sign in at `/login`
3. **Protected Routes**: The `/chat` route requires authentication
4. **Auto-Redirect**: Authenticated users are redirected to `/chat`

### Using the Auth Hook

```tsx
'use client';

import { useAuth } from '@/lib/hooks/useAuth';

export function MyComponent() {
  const {
    user,           // Current user object
    isAuthenticated,  // Auth status
    isLoading,      // Loading state
    login,          // Login function
    register,       // Register function
    logout,         // Logout function
    loginError,     // Login error
    registerError,  // Register error
  } = useAuth();

  // Your component logic
}
```

### Making API Calls

Use the axios instance for authenticated requests:

```tsx
import axiosInstance from '@/lib/api/axios';

const response = await axiosInstance.get('/api/endpoint');
```

### Using Zustand Store

Access auth state directly:

```tsx
import { useAuthStore } from '@/lib/store/auth.store';

const { user, setUser, clearUser } = useAuthStore();
```

## Key Features Explained

### 1. Token Management

- Access tokens are stored in httpOnly cookies
- Automatic token refresh on 401 errors
- Token expiration handling

### 2. State Management (Zustand)

- Persistent auth state in localStorage
- Global user state
- Simple and lightweight

### 3. Data Fetching (TanStack Query)

- Automatic request caching
- Optimistic updates
- Error handling
- Loading states

### 4. Form Validation (Zod + React Hook Form)

- Type-safe validation
- Real-time error messages
- Easy form state management

### 5. Route Protection

- Middleware-based authentication
- Automatic redirects
- Protected and public routes

## Environment Variables

- `NEXT_PUBLIC_API_URL`: Backend API URL (default: http://localhost:5000)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## API Endpoints Used

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/refresh` - Refresh access token

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT
