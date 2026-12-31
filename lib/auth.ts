import { betterAuth } from "better-auth"
import { pool } from "@/lib/db"

const isDevelopment = process.env.NODE_ENV === "development"

export const auth = betterAuth({
  database: pool,
  baseURL:
    process.env.BETTER_AUTH_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : process.env.V0_RUNTIME_URL),
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
    minPasswordLength: 8,
    maxPasswordLength: 128,
  },
  user: {
    additionalFields: {
      // Server-owned: signup payloads cannot set or change the role.
      role: {
        type: "string",
        required: false,
        defaultValue: "PHARMACIST",
        input: false,
      },
      pharmacy: {
        type: "string",
        required: false,
        input: true,
      },
    },
  },
  rateLimit: {
    enabled: true,
    window: 60,
    max: 60,
    customRules: {
      "/sign-in/email": { window: 60, max: 10 },
      "/sign-up/email": { window: 60, max: 5 },
    },
  },
  databaseHooks: {
    user: {
      create: {
        // The very first account bootstraps the pharmacy admin; every later
        // signup is always a pharmacist regardless of what the client sends.
        before: async (user) => {
          const { rows } = await pool.query<{ count: number }>('SELECT count(*)::int AS count FROM "user"')
          const isFirstUser = (rows[0]?.count ?? 1) === 0
          return { data: { ...user, role: isFirstUser ? "ADMIN" : "PHARMACIST" } }
        },
      },
    },
  },
  trustedOrigins: [
    ...(isDevelopment
      ? [
          "http://localhost:3000",
          ...(process.env.V0_RUNTIME_URL ? [process.env.V0_RUNTIME_URL] : []),
          ...(process.env.V0_DEV_APP_URL ? [process.env.V0_DEV_APP_URL] : []),
          ...(process.env.V0_BUILD_URL ? [process.env.V0_BUILD_URL] : []),
          ...(process.env.V0_SANDBOX_URL ? [process.env.V0_SANDBOX_URL] : []),
        ]
      : []),
    ...(process.env.NODE_ENV === "production"
      ? [
          ...(process.env.VERCEL_URL ? [`https://${process.env.VERCEL_URL}`] : []),
          ...(process.env.VERCEL_PROJECT_PRODUCTION_URL
            ? [`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`]
            : []),
        ]
      : []),
  ],
  session: {
    expiresIn: 60 * 60 * 24 * 7,
    updateAge: 60 * 60 * 24,
  },
  ...(isDevelopment
    ? {
        advanced: {
          // The v0 preview renders in a cross-site iframe, which requires
          // cross-site cookies for the session to persist.
          defaultCookieAttributes: {
            sameSite: "none" as const,
            secure: true,
          },
        },
      }
    : {}),
})
