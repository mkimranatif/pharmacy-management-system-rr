"use client"

import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, CheckCircle, AlertCircle } from "lucide-react"

interface User {
  id: number
  email: string
  full_name: string
  role: "ADMIN" | "PHARMACIST"
  is_active: boolean
}

// Mock user database
const mockUsers: User[] = [
  {
    id: 1,
    email: "admin@pharmacy.local",
    full_name: "John Admin",
    role: "ADMIN",
    is_active: true,
  },
  {
    id: 2,
    email: "pharmacist@pharmacy.local",
    full_name: "Jane Pharmacist",
    role: "PHARMACIST",
    is_active: true,
  },
]

export default function UsersPage() {
  const { user, loading, isAuthenticated } = useAuth()
  const router = useRouter()
  const [users, setUsers] = useState<User[]>(mockUsers)
  const [loadingData, setLoadingData] = useState(false)

  useEffect(() => {
    if (!loading && (!isAuthenticated || user?.role !== "ADMIN")) {
      router.push("/auth/login")
    }
  }, [loading, isAuthenticated, user?.role, router])

  const handleToggleActive = (userId: number) => {
    setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, is_active: !u.is_active } : u)))
  }

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="ml-64 flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-auto p-8">
          <div className="max-w-4xl">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
              <div>
                <h1 className="text-3xl font-bold">User Management</h1>
                <p className="text-muted-foreground mt-1">Manage pharmacy staff and access</p>
              </div>

              <Dialog>
                <DialogTrigger asChild>
                  <Button className="gap-2">
                    <Plus className="w-4 h-4" />
                    Add User
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add New User</DialogTitle>
                    <DialogDescription>Create a new staff account for your pharmacy</DialogDescription>
                  </DialogHeader>
                  <p className="text-sm text-muted-foreground">User creation feature coming soon</p>
                </DialogContent>
              </Dialog>
            </div>

            {/* User Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Users</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{users.length}</div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Admins</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{users.filter((u) => u.role === "ADMIN").length}</div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Pharmacists</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{users.filter((u) => u.role === "PHARMACIST").length}</div>
                </CardContent>
              </Card>
            </div>

            {/* Users Table */}
            <Card>
              <CardHeader>
                <CardTitle>Pharmacy Staff</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Name</th>
                        <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Email</th>
                        <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Role</th>
                        <th className="text-center py-3 px-4 font-semibold text-muted-foreground">Status</th>
                        <th className="text-right py-3 px-4 font-semibold text-muted-foreground">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((usr) => (
                        <tr key={usr.id} className="border-b border-border hover:bg-muted/50">
                          <td className="py-3 px-4 font-medium">{usr.full_name}</td>
                          <td className="py-3 px-4 text-muted-foreground">{usr.email}</td>
                          <td className="py-3 px-4">
                            <span className="px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                              {usr.role}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-center">
                            {usr.is_active ? (
                              <div className="flex items-center justify-center gap-1 text-green-600">
                                <CheckCircle className="w-4 h-4" />
                                <span className="text-xs">Active</span>
                              </div>
                            ) : (
                              <div className="flex items-center justify-center gap-1 text-muted-foreground">
                                <AlertCircle className="w-4 h-4" />
                                <span className="text-xs">Inactive</span>
                              </div>
                            )}
                          </td>
                          <td className="py-3 px-4 text-right space-x-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleToggleActive(usr.id)}
                              className="text-xs"
                            >
                              {usr.is_active ? "Disable" : "Enable"}
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
