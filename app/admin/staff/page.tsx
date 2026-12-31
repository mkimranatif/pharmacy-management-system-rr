"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import useSWR from "swr"
import { Pencil, ShieldCheck, Trash2, UserPlus, Users } from "lucide-react"
import { useAuth } from "@/components/auth-provider"
import { Sidebar } from "@/components/sidebar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { DeleteStaffDialog, StaffFormDialog } from "./staff-dialogs"
import type { StaffMember } from "./staff-types"

async function fetchStaff(url: string): Promise<{ staff: StaffMember[] }> {
  const response = await fetch(url)
  if (!response.ok) {
    let message = "Failed to load staff accounts"
    try {
      const body = (await response.json()) as { error?: string }
      message = body.error || message
    } catch {
      // keep the generic message when the body is not JSON
    }
    throw new Error(message)
  }
  return response.json()
}

function formatDate(value: string) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return "—"
  return date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })
}

export default function AdminStaffPage() {
  const { user, loading, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (loading) return
    if (!isAuthenticated) {
      router.replace("/auth/login")
    } else if (user?.role !== "ADMIN") {
      router.replace("/dashboard")
    }
  }, [loading, isAuthenticated, user?.role, router])

  const isAdmin = user?.role === "ADMIN"
  const { data, error, isLoading, mutate } = useSWR<{ staff: StaffMember[] }>(
    isAdmin ? "/api/admin/staff" : null,
    fetchStaff,
  )

  const [formOpen, setFormOpen] = useState(false)
  const [editingStaff, setEditingStaff] = useState<StaffMember | null>(null)
  const [deletingStaff, setDeletingStaff] = useState<StaffMember | null>(null)

  if (loading || !isAdmin) {
    return <div className="flex h-screen items-center justify-center text-sm text-muted-foreground">Loading…</div>
  }

  const staff = data?.staff ?? []
  const adminCount = staff.filter((member) => member.role === "ADMIN").length
  const pharmacistCount = staff.length - adminCount

  function openCreateDialog() {
    setEditingStaff(null)
    setFormOpen(true)
  }

  function openEditDialog(member: StaffMember) {
    setEditingStaff(member)
    setFormOpen(true)
  }

  return (
    <div className="flex h-screen bg-background text-foreground">
      <Sidebar />
      <main className="ml-64 flex-1 overflow-y-auto">
        <div className="mx-auto max-w-5xl space-y-6 p-6 md:p-8">
          <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-balance">Staff accounts</h1>
              <p className="mt-1 text-sm text-muted-foreground text-pretty">
                Create sign-in accounts for your pharmacy team and control who has administrator access.
              </p>
            </div>
            <Button onClick={openCreateDialog} className="gap-2 self-start">
              <UserPlus className="w-4 h-4" />
              Add staff
            </Button>
          </header>

          <section aria-label="Staff overview" className="grid gap-4 sm:grid-cols-3">
            <Card>
              <CardHeader className="pb-2">
                <CardDescription className="flex items-center gap-2">
                  <Users className="w-4 h-4" /> Total staff
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-semibold tabular-nums">{isLoading ? "—" : staff.length}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4" /> Administrators
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-semibold tabular-nums">{isLoading ? "—" : adminCount}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription className="flex items-center gap-2">
                  <Users className="w-4 h-4" /> Pharmacists
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-semibold tabular-nums">{isLoading ? "—" : pharmacistCount}</p>
              </CardContent>
            </Card>
          </section>

          <section aria-label="Staff directory">
            <Card>
              <CardHeader>
                <CardTitle>Pharmacy team</CardTitle>
                <CardDescription>
                  Administrators manage inventory, sales, and staff accounts. Pharmacists can dispense and search medicines.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {error ? (
                  <div
                    role="alert"
                    className="flex flex-col items-start gap-3 rounded-md border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive sm:flex-row sm:items-center sm:justify-between"
                  >
                    <span>{error instanceof Error ? error.message : "Failed to load staff accounts"}</span>
                    <Button variant="outline" size="sm" onClick={() => mutate()}>
                      Try again
                    </Button>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Pharmacy</TableHead>
                          <TableHead>Role</TableHead>
                          <TableHead>Added</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {isLoading &&
                          Array.from({ length: 3 }).map((_, index) => (
                            <TableRow key={index}>
                              <TableCell><Skeleton className="h-4 w-32 bg-muted/60" /></TableCell>
                              <TableCell><Skeleton className="h-4 w-44 bg-muted/60" /></TableCell>
                              <TableCell><Skeleton className="h-4 w-24 bg-muted/60" /></TableCell>
                              <TableCell><Skeleton className="h-5 w-24 bg-muted/60" /></TableCell>
                              <TableCell><Skeleton className="h-4 w-20 bg-muted/60" /></TableCell>
                              <TableCell><Skeleton className="ml-auto h-8 w-24 bg-muted/60" /></TableCell>
                            </TableRow>
                          ))}

                        {!isLoading && staff.length === 0 && (
                          <TableRow>
                            <TableCell colSpan={6} className="py-10 text-center">
                              <p className="text-sm font-medium">No staff accounts yet</p>
                              <p className="mt-1 text-sm text-muted-foreground">
                                Add a staff account so your team can sign in.
                              </p>
                            </TableCell>
                          </TableRow>
                        )}

                        {staff.map((member) => {
                          const isSelf = member.id === user?.id
                          return (
                            <TableRow key={member.id}>
                              <TableCell className="font-medium">
                                <span className="flex items-center gap-2">
                                  {member.name}
                                  {isSelf && (
                                    <Badge variant="secondary" className="text-[10px] uppercase tracking-wide">
                                      You
                                    </Badge>
                                  )}
                                </span>
                              </TableCell>
                              <TableCell className="text-muted-foreground">{member.email}</TableCell>
                              <TableCell className="text-muted-foreground">{member.pharmacy || "—"}</TableCell>
                              <TableCell>
                                <Badge
                                  variant={member.role === "ADMIN" ? "default" : "secondary"}
                                  className="font-medium"
                                >
                                  {member.role === "ADMIN" ? "Administrator" : "Pharmacist"}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-muted-foreground">{formatDate(member.createdAt)}</TableCell>
                              <TableCell className="text-right">
                                <div className="flex justify-end gap-1">
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => openEditDialog(member)}
                                    aria-label={`Edit ${member.name}`}
                                  >
                                    <Pencil className="w-4 h-4" />
                                    <span className="sr-only sm:not-sr-only">Edit</span>
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    disabled={isSelf}
                                    title={isSelf ? "You cannot delete your own account" : undefined}
                                    onClick={() => setDeletingStaff(member)}
                                    className="text-destructive hover:text-destructive"
                                    aria-label={`Delete ${member.name}`}
                                  >
                                    <Trash2 className="w-4 h-4" />
                                    <span className="sr-only sm:not-sr-only">Delete</span>
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          )
                        })}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </section>
        </div>
      </main>

      <StaffFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        staff={editingStaff}
        currentUserId={user?.id ?? ""}
        onSaved={() => void mutate()}
      />
      <DeleteStaffDialog
        staff={deletingStaff}
        onOpenChange={(open) => {
          if (!open) setDeletingStaff(null)
        }}
        onDeleted={() => void mutate()}
      />
    </div>
  )
}
