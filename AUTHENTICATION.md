# Authentication System Overview

## Architecture

The Pharmacy Management System uses **Supabase Authentication** with role-based access control (RBAC).

### Components

1. **Supabase Auth** - Managed authentication service
   - Handles user sign-in/sign-out
   - Manages JWT tokens
   - Stores authentication state

2. **Profiles Table** - Custom user metadata
   - Stores `full_name` and `role` (ADMIN or PHARMACIST)
   - Linked to Supabase `auth.users` by `id`

3. **Auth Provider** - React context wrapper
   - Monitors auth state changes
   - Provides user data to components
   - Handles logout functionality

4. **Proxy** - Middleware for route protection
   - Redirects unauthenticated users to login
   - Protects `/dashboard`, `/inventory`, and `/pos` routes

### User Roles

| Role | Permissions | Access |
|------|-------------|--------|
| **ADMIN** | Full system access | Dashboard, Inventory, Sales Reports, User Management |
| **PHARMACIST** | Sales only | Dashboard, Point of Sale, Medicine Search |

## Data Flow

```
1. User enters credentials on Login Page
   ↓
2. Supabase.auth.signInWithPassword()
   ↓
3. Supabase returns JWT token + user session
   ↓
4. Auth Provider fetches profile from database
   ↓
5. User is loaded into React context
   ↓
6. Redirect to Dashboard
```

## Files Involved

- `/lib/supabase/client.ts` - Browser Supabase client
- `/lib/supabase/server.ts` - Server Supabase client
- `/lib/supabase/proxy.ts` - Middleware for route protection
- `/components/auth-provider.tsx` - React context for auth state
- `/app/auth/login/page.tsx` - Login page
- `/app/dashboard/page.tsx` - Protected page example

## Creating New Protected Routes

To create a new protected page:

1. Create component as "use client"
2. Use `useAuth()` hook to check authentication:

```tsx
"use client"
import { useAuth } from "@/components/auth-provider"

export default function MyProtectedPage() {
  const { user, loading, isAuthenticated } = useAuth()
  
  if (loading) return <div>Loading...</div>
  if (!isAuthenticated) return null // Proxy redirects to login
  
  return <div>Welcome, {user?.full_name}</div>
}
```

3. Add route to `/lib/supabase/proxy.ts` if needed for server-side protection

## Security Notes

- Passwords are never stored in the app
- JWT tokens are managed by Supabase
- Session cookies are set automatically
- Row Level Security (RLS) protects database queries
- All API calls require authentication
