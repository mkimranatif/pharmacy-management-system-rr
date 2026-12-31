export type StaffRole = "ADMIN" | "PHARMACIST"

export interface StaffMember {
  id: string
  name: string
  email: string
  role: StaffRole
  pharmacy: string | null
  createdAt: string
}

export async function readErrorMessage(response: Response, fallback: string) {
  try {
    const body = (await response.json()) as { error?: string }
    return body.error || fallback
  } catch {
    return fallback
  }
}
