"use client"

import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { ReceiptTemplate } from "@/components/receipt/receipt-template"

export default function ReceiptPage({ params }: { params: Promise<{ id: string }> }) {
  const { user, loading, isAuthenticated } = useAuth()
  const router = useRouter()
  const [receiptId, setReceiptId] = useState<string | null>(null)
  const [receiptData, setReceiptData] = useState(null)
  const [loadingData, setLoadingData] = useState(true)

  useEffect(() => {
    params.then((p) => setReceiptId(p.id))
  }, [params])

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push("/auth/login")
    }
  }, [loading, isAuthenticated, router])

  useEffect(() => {
    if (!receiptId) return

    const fetchReceipt = async () => {
      try {
        const res = await fetch(`/api/receipts?sale_id=${receiptId}`)
        if (res.ok) {
          const data = await res.json()
          setReceiptData(data[0] || null)
        }
      } catch (error) {
        console.error("Error fetching receipt:", error)
      } finally {
        setLoadingData(false)
      }
    }

    fetchReceipt()
  }, [receiptId])

  if (loading || loadingData) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="ml-64 flex-1 flex items-center justify-center p-8 bg-muted/20">
        {receiptData ? <ReceiptTemplate receipt={receiptData} /> : <p>Receipt not found</p>}
      </div>
    </div>
  )
}
