"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Plus, Edit2, Trash2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { useRouter } from "next/navigation"
import Sidebar from "@/components/sidebar"

interface Interaction {
  id: string
  drug1: string
  drug2: string
  severity: "LOW" | "MODERATE" | "HIGH" | "CRITICAL"
  description: string
}

export default function DrugInteractionsPage() {
  const router = useRouter()
  const [interactions, setInteractions] = useState<Interaction[]>([
    {
      id: "1",
      drug1: "Warfarin",
      drug2: "Aspirin",
      severity: "CRITICAL",
      description: "Combined use increases bleeding risk significantly",
    },
    {
      id: "2",
      drug1: "Metformin",
      drug2: "Alcohol",
      severity: "HIGH",
      description: "May increase risk of lactic acidosis",
    },
    {
      id: "3",
      drug1: "Ibuprofen",
      drug2: "Lisinopril",
      severity: "MODERATE",
      description: "May reduce blood pressure medication effectiveness",
    },
    {
      id: "4",
      drug1: "Fluconazole",
      drug2: "Simvastatin",
      severity: "HIGH",
      description: "Increases statin levels, higher risk of myopathy",
    },
  ])

  const [editingId, setEditingId] = useState<string | null>(null)
  const [showEditModal, setShowEditModal] = useState(false)
  const [selectedInteraction, setSelectedInteraction] = useState<Interaction | null>(null)

  const severityConfig = {
    LOW: "bg-green-100 text-green-800",
    MODERATE: "bg-yellow-100 text-yellow-800",
    HIGH: "bg-red-100 text-red-800",
    CRITICAL: "bg-red-900 text-white",
  }

  const handleEdit = (interaction: Interaction) => {
    setSelectedInteraction(interaction)
    setShowEditModal(true)
    setEditingId(interaction.id)
  }

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this interaction?")) {
      setInteractions(interactions.filter((i) => i.id !== id))
    }
  }

  const handleSaveChanges = () => {
    if (selectedInteraction && editingId) {
      const updatedInteractions = interactions.map((interaction) =>
        interaction.id === editingId ? { ...interaction, ...selectedInteraction } : interaction,
      )
      setInteractions(updatedInteractions)
      setShowEditModal(false)
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Fixed sidebar */}
      <div className="w-64 fixed left-0 top-0 h-screen overflow-y-auto">
        <Sidebar />
      </div>

      <div className="flex-1 ml-64 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-auto p-6">
          <div className="max-w-6xl">
            <div className="mb-6">
              <div className="flex justify-between items-center">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">Drug Interactions</h1>
                  <p className="text-gray-600 mt-1">Check and manage drug interaction alerts</p>
                </div>
                <Button className="bg-[#22c55e] hover:bg-[#16a34a] text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Interaction
                </Button>
              </div>
            </div>

            <div className="grid gap-4">
              {interactions.map((interaction) => (
                <Card key={interaction.id} className="border-l-4 border-l-red-500 hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-3">
                          <AlertTriangle className="w-5 h-5 text-red-600" />
                          <div>
                            <CardTitle className="text-lg">
                              {interaction.drug1} + {interaction.drug2}
                            </CardTitle>
                          </div>
                        </div>
                      </div>
                      <Badge className={severityConfig[interaction.severity]}>{interaction.severity}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 mb-4">{interaction.description}</p>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleEdit(interaction)}
                        className="gap-2 bg-[#22c55e] hover:bg-[#16a34a] text-white border-0"
                      >
                        <Edit2 className="w-4 h-4" />
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDelete(interaction.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50 bg-transparent"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Edit modal for drug interactions */}
      {showEditModal && selectedInteraction && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Edit Interaction</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Drug 1</label>
                <input
                  type="text"
                  defaultValue={selectedInteraction.drug1}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  onChange={(e) => setSelectedInteraction((prev) => ({ ...prev!, drug1: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Drug 2</label>
                <input
                  type="text"
                  defaultValue={selectedInteraction.drug2}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  onChange={(e) => setSelectedInteraction((prev) => ({ ...prev!, drug2: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Severity</label>
                <select
                  defaultValue={selectedInteraction.severity}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  onChange={(e) =>
                    setSelectedInteraction((prev) => ({
                      ...prev!,
                      severity: e.target.value as Interaction["severity"],
                    }))
                  }
                >
                  <option>LOW</option>
                  <option>MODERATE</option>
                  <option>HIGH</option>
                  <option>CRITICAL</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Description</label>
                <textarea
                  defaultValue={selectedInteraction.description}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  rows={3}
                  onChange={(e) => setSelectedInteraction((prev) => ({ ...prev!, description: e.target.value }))}
                />
              </div>
              <div className="flex gap-2">
                <Button onClick={handleSaveChanges} className="flex-1 bg-[#22c55e] hover:bg-[#16a34a] text-white">
                  Save Changes
                </Button>
                <Button onClick={() => setShowEditModal(false)} variant="outline" className="flex-1">
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
