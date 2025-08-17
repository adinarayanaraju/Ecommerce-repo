"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { saleEvents, createSaleEvent, type SaleEvent } from "@/lib/sales-service"
import { Plus, Calendar, TrendingUp, Users, DollarSign } from "lucide-react"

export default function SalesManagementPage() {
  const [sales, setSales] = useState<SaleEvent[]>([])
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [newSale, setNewSale] = useState({
    name: "",
    description: "",
    type: "big_bang" as const,
    discountType: "percentage" as const,
    discountValue: 0,
    minOrderValue: 0,
    maxDiscount: 0,
    startDate: "",
    endDate: "",
    applicableCategories: [] as string[],
  })

  useEffect(() => {
    setSales(saleEvents)
  }, [])

  const handleCreateSale = async () => {
    try {
      const saleData = {
        ...newSale,
        status: "draft" as const,
        startDate: new Date(newSale.startDate),
        endDate: new Date(newSale.endDate),
        applicableProducts: [],
        usageLimit: undefined,
      }

      const createdSale = await createSaleEvent(saleData)
      setSales([...sales, createdSale])
      setIsCreateDialogOpen(false)
      setNewSale({
        name: "",
        description: "",
        type: "big_bang",
        discountType: "percentage",
        discountValue: 0,
        minOrderValue: 0,
        maxDiscount: 0,
        startDate: "",
        endDate: "",
        applicableCategories: [],
      })
    } catch (error) {
      console.error("Failed to create sale:", error)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500"
      case "scheduled":
        return "bg-blue-500"
      case "ended":
        return "bg-gray-500"
      default:
        return "bg-yellow-500"
    }
  }

  const getSaleTypeIcon = (type: string) => {
    switch (type) {
      case "flash_sale":
        return "⚡"
      case "big_bang":
        return "💥"
      case "seasonal":
        return "🎄"
      case "festival":
        return "🎉"
      default:
        return "🏷️"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Sales Management</h1>
          <p className="text-muted-foreground">Create and manage big bang sales, flash sales, and promotional events</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Sale Event
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Sale Event</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Sale Name</Label>
                  <Input
                    id="name"
                    value={newSale.name}
                    onChange={(e) => setNewSale({ ...newSale, name: e.target.value })}
                    placeholder="Big Bang Sale 2024"
                  />
                </div>
                <div>
                  <Label htmlFor="type">Sale Type</Label>
                  <Select value={newSale.type} onValueChange={(value: any) => setNewSale({ ...newSale, type: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="big_bang">💥 Big Bang Sale</SelectItem>
                      <SelectItem value="flash_sale">⚡ Flash Sale</SelectItem>
                      <SelectItem value="seasonal">🎄 Seasonal Sale</SelectItem>
                      <SelectItem value="festival">🎉 Festival Sale</SelectItem>
                      <SelectItem value="clearance">🏷️ Clearance Sale</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={newSale.description}
                  onChange={(e) => setNewSale({ ...newSale, description: e.target.value })}
                  placeholder="Biggest sale of the year with amazing discounts..."
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="discountType">Discount Type</Label>
                  <Select
                    value={newSale.discountType}
                    onValueChange={(value: any) => setNewSale({ ...newSale, discountType: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="percentage">Percentage</SelectItem>
                      <SelectItem value="fixed">Fixed Amount</SelectItem>
                      <SelectItem value="bogo">Buy One Get One</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="discountValue">Discount Value</Label>
                  <Input
                    id="discountValue"
                    type="number"
                    value={newSale.discountValue}
                    onChange={(e) => setNewSale({ ...newSale, discountValue: Number(e.target.value) })}
                    placeholder="50"
                  />
                </div>
                <div>
                  <Label htmlFor="maxDiscount">Max Discount (₹)</Label>
                  <Input
                    id="maxDiscount"
                    type="number"
                    value={newSale.maxDiscount}
                    onChange={(e) => setNewSale({ ...newSale, maxDiscount: Number(e.target.value) })}
                    placeholder="5000"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="startDate">Start Date</Label>
                  <Input
                    id="startDate"
                    type="datetime-local"
                    value={newSale.startDate}
                    onChange={(e) => setNewSale({ ...newSale, startDate: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="endDate">End Date</Label>
                  <Input
                    id="endDate"
                    type="datetime-local"
                    value={newSale.endDate}
                    onChange={(e) => setNewSale({ ...newSale, endDate: e.target.value })}
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleCreateSale}>Create Sale Event</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Sales</p>
                <p className="text-2xl font-bold">{sales.filter((s) => s.status === "active").length}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Revenue</p>
                <p className="text-2xl font-bold">₹{(2547 * 1299).toLocaleString()}</p>
              </div>
              <DollarSign className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Customers Reached</p>
                <p className="text-2xl font-bold">
                  {sales.reduce((acc, sale) => acc + sale.usedCount, 0).toLocaleString()}
                </p>
              </div>
              <Users className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Scheduled Sales</p>
                <p className="text-2xl font-bold">{sales.filter((s) => s.status === "scheduled").length}</p>
              </div>
              <Calendar className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sales List */}
      <Card>
        <CardHeader>
          <CardTitle>All Sale Events</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {sales.map((sale) => (
              <div key={sale.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="text-2xl">{getSaleTypeIcon(sale.type)}</div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">{sale.name}</h3>
                      <Badge className={getStatusColor(sale.status)}>{sale.status}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{sale.description}</p>
                    <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                      <span>Discount: {sale.discountValue}%</span>
                      <span>Used: {sale.usedCount.toLocaleString()}</span>
                      <span>
                        {new Date(sale.startDate).toLocaleDateString()} - {new Date(sale.endDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    Edit
                  </Button>
                  <Button variant="outline" size="sm">
                    View Analytics
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
