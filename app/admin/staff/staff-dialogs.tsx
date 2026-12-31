"use client"

import { useEffect, useState, type FormEvent } from "react"
import { Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { readErrorMessage, type StaffMember, type StaffRole } from "./staff-types"

interface StaffFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  staff: StaffMember | null
  currentUserId: string
  onSaved: () => void
}

export function StaffFormDialog({ open, onOpenChange, staff, currentUserId, onSaved }: StaffFormDialogProps) {
  const isEditing = staff !== null
  const isSelf = staff?.id === currentUserId

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [pharmacy, setPharmacy] = useState("")
  const [role, setRole] = useState<StaffRole>("PHARMACIST")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!open) return
    setName(staff?.name ?? "")
    setEmail(staff?.email ?? "")
    setPharmacy(staff?.pharmacy ?? "")
    setRole(staff?.role ?? "PHARMACIST")
    setPassword("")
    setError("")
    setSaving(false)
  }, [open, staff])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")

    if (!name.trim()) {
      setError("Name is required")
      return
    }
    if (!isEditing && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address")
      return
    }
    if (!isEditing && password.length < 8) {
      setError("Password must be at least 8 characters")
      return
    }
    if (isEditing && password.length > 0 && password.length < 8) {
      setError("Password must be at least 8 characters")
      return
    }

    setSaving(true)
    try {
      const response = isEditing
        ? await fetch(`/api/admin/staff/${staff.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: name.trim(),
              role: isSelf ? undefined : role,
              pharmacy: pharmacy.trim(),
              password: isSelf || password.length === 0 ? undefined : password,
            }),
          })
        : await fetch("/api/admin/staff", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: name.trim(),
              email: email.trim(),
              role,
              pharmacy: pharmacy.trim(),
              password,
            }),
          })

      if (!response.ok) {
        setError(await readErrorMessage(response, "Unable to save staff account"))
        return
      }

      onSaved()
      onOpenChange(false)
    } catch {
      setError("Unable to reach the server. Check your connection and try again.")
    } finally {
      setSaving(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{isEditing ? "Edit staff account" : "Add staff account"}</DialogTitle>
          <DialogDescription>
            {isEditing
              ? "Update this staff member's details and access level."
              : "Create sign-in credentials for a new pharmacy staff member."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="space-y-2">
            <Label htmlFor="staff-name">Full name</Label>
            <Input
              id="staff-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              autoComplete="off"
              maxLength={100}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="staff-email">Email</Label>
            <Input
              id="staff-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              disabled={isEditing}
              autoComplete="off"
              maxLength={254}
              required
            />
            {isEditing && (
              <p className="text-xs text-muted-foreground">Email is used as the sign-in name and cannot be changed.</p>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="staff-role">Role</Label>
              <Select
                value={role}
                onValueChange={(value) => setRole(value as StaffRole)}
                disabled={isSelf}
              >
                <SelectTrigger id="staff-role" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="PHARMACIST">Pharmacist</SelectItem>
                  <SelectItem value="ADMIN">Administrator</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="staff-pharmacy">Pharmacy</Label>
              <Input
                id="staff-pharmacy"
                value={pharmacy}
                onChange={(event) => setPharmacy(event.target.value)}
                placeholder="Optional"
                maxLength={120}
              />
            </div>
          </div>

          {isSelf ? (
            <p className="text-xs text-muted-foreground">
              You cannot change your own role or password from this page.
            </p>
          ) : (
            <div className="space-y-2">
              <Label htmlFor="staff-password">{isEditing ? "New password" : "Password"}</Label>
              <Input
                id="staff-password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder={isEditing ? "Leave blank to keep current password" : "At least 8 characters"}
                autoComplete="new-password"
                minLength={8}
                maxLength={128}
                required={!isEditing}
              />
              {isEditing && (
                <p className="text-xs text-muted-foreground">
                  Setting a new password signs this staff member out of all active sessions.
                </p>
              )}
            </div>
          )}

          {error && (
            <p role="alert" className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {error}
            </p>
          )}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={saving}>
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving && <Loader2 className="w-4 h-4 animate-spin" />}
              {isEditing ? "Save changes" : "Create account"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

interface DeleteStaffDialogProps {
  staff: StaffMember | null
  onOpenChange: (open: boolean) => void
  onDeleted: () => void
}

export function DeleteStaffDialog({ staff, onOpenChange, onDeleted }: DeleteStaffDialogProps) {
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    if (staff) {
      setDeleting(false)
      setError("")
    }
  }, [staff])

  async function handleDelete() {
    if (!staff) return
    setDeleting(true)
    setError("")
    try {
      const response = await fetch(`/api/admin/staff/${staff.id}`, { method: "DELETE" })
      if (!response.ok) {
        setError(await readErrorMessage(response, "Unable to delete staff account"))
        return
      }
      onDeleted()
      onOpenChange(false)
    } catch {
      setError("Unable to reach the server. Check your connection and try again.")
    } finally {
      setDeleting(false)
    }
  }

  return (
    <AlertDialog open={staff !== null} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete {staff?.name}?</AlertDialogTitle>
          <AlertDialogDescription>
            This permanently removes the sign-in account for {staff?.email} and signs them out everywhere.
            This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        {error && (
          <p role="alert" className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {error}
          </p>
        )}
        <AlertDialogFooter>
          <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
          <Button variant="destructive" onClick={handleDelete} disabled={deleting}>
            {deleting && <Loader2 className="w-4 h-4 animate-spin" />}
            Delete account
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
