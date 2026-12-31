"use client"

import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Database, Lock, Bell, RotateCw } from "lucide-react"

export default function SystemsPage() {
  const { user, loading, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push("/auth/login")
    }
  }, [loading, isAuthenticated, router])

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="ml-64 flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-auto p-8 bg-slate-50">
          <div className="max-w-6xl">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-slate-900 mb-2">System Settings</h1>
              <p className="text-slate-600">Configure pharmacy management system settings</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Database className="w-5 h-5" />
                    Backup & Restore
                  </CardTitle>
                  <CardDescription>Manage system backups</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-slate-600">Create or restore system backups</p>
                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1 bg-transparent">
                      Create Backup
                    </Button>
                    <Button variant="outline" className="flex-1 bg-transparent">
                      Restore
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lock className="w-5 h-5" />
                    Security
                  </CardTitle>
                  <CardDescription>System security settings</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-slate-600">Manage security and access controls</p>
                  <Button variant="outline" className="w-full bg-transparent">
                    Security Settings
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bell className="w-5 h-5" />
                    Notifications
                  </CardTitle>
                  <CardDescription>Configure alerts and notifications</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-slate-600">Setup notification preferences</p>
                  <Button variant="outline" className="w-full bg-transparent">
                    Notification Settings
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <RotateCw className="w-5 h-5" />
                    Maintenance
                  </CardTitle>
                  <CardDescription>System maintenance tools</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-slate-600">Perform system maintenance</p>
                  <Button variant="outline" className="w-full bg-transparent">
                    Maintenance Tools
                  </Button>
                </CardContent>
              </Card>
            </div>

            <Card className="mt-6">
              <CardHeader>
                <CardTitle>System Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-slate-600">System Version</p>
                    <p className="font-semibold text-slate-900">1.0.0</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Last Backup</p>
                    <p className="font-semibold text-slate-900">2025-12-25</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Database Size</p>
                    <p className="font-semibold text-slate-900">245 MB</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Active Users</p>
                    <p className="font-semibold text-slate-900">2</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
