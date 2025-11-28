"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit2, Trash2, TrendingUp } from "lucide-react"

const cpas = [
  {
    id: 1,
    name: "Canva Pro Signup",
    reward: 12,
    conversions: 245,
    earnings: 1470,
    status: "active",
    network: "CPAGrip",
  },
  {
    id: 2,
    name: "Audible 30-Day Trial",
    reward: 8,
    conversions: 189,
    earnings: 1512,
    status: "active",
    network: "CPAGrip",
  },
  {
    id: 3,
    name: "Bluehost Hosting",
    reward: 25,
    conversions: 42,
    earnings: 1050,
    status: "paused",
    network: "Affiliate Program",
  },
]

export default function OffersManagementPage() {
  return (
    <div className="space-y-8 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">CPA & Affiliate Offers</h1>
          <p className="text-muted-foreground mt-1">Manage offers and track conversions</p>
        </div>
        <Button className="bg-accent hover:bg-accent/90">
          <Plus className="w-4 h-4 mr-2" />
          Add New Offer
        </Button>
      </div>

      {/* Offers Table */}
      <Card>
        <CardHeader>
          <CardTitle>Active Offers</CardTitle>
          <CardDescription>CPA offers and affiliate products</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b">
                <tr>
                  <th className="text-left py-3 font-semibold">Offer Name</th>
                  <th className="text-center py-3 font-semibold">Network</th>
                  <th className="text-center py-3 font-semibold">Reward</th>
                  <th className="text-center py-3 font-semibold">Conversions</th>
                  <th className="text-right py-3 font-semibold">Earnings</th>
                  <th className="text-center py-3 font-semibold">Status</th>
                  <th className="text-right py-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {cpas.map((offer) => (
                  <tr key={offer.id} className="border-b hover:bg-muted/50">
                    <td className="py-4 font-medium">{offer.name}</td>
                    <td className="text-center py-4 text-sm">{offer.network}</td>
                    <td className="text-center py-4 font-semibold text-accent">{offer.reward} credits</td>
                    <td className="text-center py-4">{offer.conversions}</td>
                    <td className="text-right py-4 font-semibold text-green-500">${offer.earnings}</td>
                    <td className="text-center py-4">
                      <Badge variant={offer.status === "active" ? "default" : "secondary"}>{offer.status}</Badge>
                    </td>
                    <td className="text-right py-4 flex gap-2 justify-end">
                      <Button size="sm" variant="ghost">
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost" className="text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center justify-between">
              <span>Total Conversions</span>
              <TrendingUp className="w-4 h-4 text-green-500" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">476</div>
            <p className="text-xs text-green-500 mt-1">+12% this week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Total CPA Earnings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$4,032</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Avg Payout per Conversion</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$8.48</div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
