"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, Plus, Calendar, Clock, LogIn, LogOut } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Sidebar } from "@/components/sidebar"

interface ShiftLog {
  id: string
  staffId: string
  date: string
  clockInTime?: string
  clockOutTime?: string
  status: "IN_PROGRESS" | "COMPLETED"
}

export default function StaffPage() {
  const [staff] = useState([
    {
      id: "1",
      name: "Sarah Johnson",
      role: "Pharmacist",
      email: "sarah@apharmacy.com",
      phone: "+1-555-0101",
      status: "ACTIVE",
      joinDate: "2023-01-15",
      shift: "Morning (6 AM - 2 PM)",
    },
    {
      id: "2",
      name: "Mike Anderson",
      role: "Pharmacy Technician",
      email: "mike@apharmacy.com",
      phone: "+1-555-0102",
      status: "ACTIVE",
      joinDate: "2023-06-10",
      shift: "Evening (2 PM - 10 PM)",
    },
    {
      id: "3",
      name: "Lisa Chen",
      role: "Store Manager",
      email: "lisa@apharmacy.com",
      phone: "+1-555-0103",
      status: "ACTIVE",
      joinDate: "2022-03-01",
      shift: "Full-time Management",
    },
  ])

  const [today, setToday] = useState<string | null>(null)
  const [shiftLogs, setShiftLogs] = useState<ShiftLog[]>([])

  useEffect(() => {
    const currentDate = new Date().toISOString().split("T")[0]
    setToday(currentDate)
    setShiftLogs([
      {
        id: "log1",
        staffId: "1",
        date: currentDate,
        clockInTime: "06:00",
        status: "IN_PROGRESS",
      },
      {
        id: "log2",
        staffId: "2",
        date: currentDate,
        clockInTime: "14:00",
        clockOutTime: "22:00",
        status: "COMPLETED",
      },
    ])
  }, [])

  const handleClockIn = (staffId: string) => {
    const currentDate = today ?? new Date().toISOString().split("T")[0]
    const existingLog = shiftLogs.find((log) => log.staffId === staffId && log.date === currentDate)

    if (!existingLog) {
      const newLog: ShiftLog = {
        id: `log-${Date.now()}`,
        staffId,
        date: currentDate,
        clockInTime: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
        status: "IN_PROGRESS",
      }
      setShiftLogs([...shiftLogs, newLog])
    }
  }

  const handleClockOut = (staffId: string) => {
    const currentDate = today ?? new Date().toISOString().split("T")[0]
    setShiftLogs(
      shiftLogs.map((log) =>
        log.staffId === staffId && log.date === currentDate && log.status === "IN_PROGRESS"
          ? {
              ...log,
              clockOutTime: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
              status: "COMPLETED",
            }
          : log,
      ),
    )
  }

  const getTodayLog = (staffId: string) => {
    if (!today) return undefined
    return shiftLogs.find((log) => log.staffId === staffId && log.date === today)
  }

  return (
    <>
      <Sidebar />
      <div className="ml-64 h-screen bg-[#f9fafb] overflow-y-auto">
        <div className="p-6 md:p-8 max-w-6xl mx-auto">
          <div className="mb-8 flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Staff & HR</h1>
              <p className="text-gray-600 mt-1">Manage staff, shifts, and permissions</p>
            </div>
            <Button className="bg-green-600 hover:bg-green-700">
              <Plus className="w-4 h-4 mr-2" />
              Add Staff Member
            </Button>
          </div>

          <Card className="mb-6 bg-blue-50 border-blue-200">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-600 font-medium">Total Staff</p>
                  <p className="text-4xl font-bold text-blue-700 mt-2">{staff.length}</p>
                </div>
                <Users className="w-16 h-16 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4">
            {staff.map((member) => {
              const todayLog = getTodayLog(member.id)
              const isClockIn = todayLog?.status === "IN_PROGRESS"

              return (
                <Card key={member.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{member.name}</CardTitle>
                        <p className="text-sm text-gray-600 mt-1">{member.role}</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800">{member.status}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-600">Email</p>
                        <p className="font-medium text-sm">{member.email}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Phone</p>
                        <p className="font-medium">{member.phone}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Join Date</p>
                        <p className="font-medium">{member.joinDate}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-sm text-gray-600">Current Shift</p>
                          <p className="font-medium text-sm">{member.shift}</p>
                        </div>
                      </div>
                    </div>

                    <div className="border-t pt-4">
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        Shift Management
                      </h4>
                      <div className="bg-gray-50 p-4 rounded-lg mb-3">
                        {todayLog ? (
                          <div className="space-y-2">
                            <div className="flex justify-between items-center">
                              <span className="text-sm text-gray-600">Clock In:</span>
                              <span className="font-semibold">{todayLog.clockInTime}</span>
                            </div>
                            {todayLog.clockOutTime && (
                              <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Clock Out:</span>
                                <span className="font-semibold">{todayLog.clockOutTime}</span>
                              </div>
                            )}
                            <div className="flex justify-between items-center">
                              <span className="text-sm text-gray-600">Status:</span>
                              <Badge
                                className={
                                  todayLog.status === "IN_PROGRESS"
                                    ? "bg-green-100 text-green-800"
                                    : "bg-gray-100 text-gray-800"
                                }
                              >
                                {todayLog.status === "IN_PROGRESS" ? "Clocked In" : "Completed"}
                              </Badge>
                            </div>
                          </div>
                        ) : (
                          <p className="text-sm text-gray-600">No shift logged today</p>
                        )}
                      </div>

                      <div className="flex gap-2">
                        {!isClockIn ? (
                          <Button
                            size="sm"
                            className="bg-green-600 hover:bg-green-700 flex-1"
                            onClick={() => handleClockIn(member.id)}
                          >
                            <LogIn className="w-4 h-4 mr-2" />
                            Clock In
                          </Button>
                        ) : (
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-1 bg-transparent"
                            onClick={() => handleClockOut(member.id)}
                          >
                            <LogOut className="w-4 h-4 mr-2" />
                            Clock Out
                          </Button>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-2 pt-4 border-t">
                      <Button size="sm" variant="outline">
                        Edit
                      </Button>
                      <Button size="sm" variant="outline">
                        Permissions
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </>
  )
}
