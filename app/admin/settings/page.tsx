"use client"

import { useState } from "react"
import { AdminGuard } from "@/components/admin/admin-guard"
import { AdminHeader } from "@/components/admin/admin-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"

export default function AdminSettingsPage() {
  const [storeSettings, setStoreSettings] = useState({
    storeName: "My Ecommerce Store",
    storeDescription: "Your one-stop shop for everything",
    contactEmail: "contact@store.com",
    supportPhone: "+1 (555) 123-4567",
    address: "123 Main St, City, State 12345",
    currency: "USD",
    taxRate: "8.5",
    shippingFee: "9.99",
    freeShippingThreshold: "50.00",
  })

  const [paymentSettings, setPaymentSettings] = useState({
    stripeEnabled: true,
    paypalEnabled: true,
    codEnabled: false,
    stripePublicKey: "pk_test_...",
    stripeSecretKey: "sk_test_...",
    paypalClientId: "paypal_client_id",
    paypalSecret: "paypal_secret",
  })

  const [displaySettings, setDisplaySettings] = useState({
    showRatings: true,
    showReviews: true,
    showStock: true,
    showSalesBadge: true,
    enableWishlist: true,
    enableCompare: false,
    productsPerPage: "12",
    featuredProductsCount: "8",
  })

  const handleSaveStoreSettings = () => {
    console.log("[v0] Saving store settings:", storeSettings)
  }

  const handleSavePaymentSettings = () => {
    console.log("[v0] Saving payment settings:", paymentSettings)
  }

  const handleSaveDisplaySettings = () => {
    console.log("[v0] Saving display settings:", displaySettings)
  }

  return (
    <AdminGuard>
      <div className="min-h-screen bg-background">
        <AdminHeader />

        <main className="md:pl-64">
          <div className="p-6 space-y-6">
            <div>
              <h1 className="text-3xl font-bold">Settings</h1>
              <p className="text-muted-foreground">Manage your store configuration and preferences</p>
            </div>

            <Tabs defaultValue="store" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="store">Store Settings</TabsTrigger>
                <TabsTrigger value="payment">Payment Settings</TabsTrigger>
                <TabsTrigger value="display">Display Settings</TabsTrigger>
              </TabsList>

              <TabsContent value="store" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Store Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="storeName">Store Name</Label>
                        <Input
                          id="storeName"
                          value={storeSettings.storeName}
                          onChange={(e) => setStoreSettings({ ...storeSettings, storeName: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="contactEmail">Contact Email</Label>
                        <Input
                          id="contactEmail"
                          type="email"
                          value={storeSettings.contactEmail}
                          onChange={(e) => setStoreSettings({ ...storeSettings, contactEmail: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="storeDescription">Store Description</Label>
                      <Textarea
                        id="storeDescription"
                        value={storeSettings.storeDescription}
                        onChange={(e) => setStoreSettings({ ...storeSettings, storeDescription: e.target.value })}
                        rows={3}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="supportPhone">Support Phone</Label>
                        <Input
                          id="supportPhone"
                          value={storeSettings.supportPhone}
                          onChange={(e) => setStoreSettings({ ...storeSettings, supportPhone: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="currency">Currency</Label>
                        <Input
                          id="currency"
                          value={storeSettings.currency}
                          onChange={(e) => setStoreSettings({ ...storeSettings, currency: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address">Store Address</Label>
                      <Input
                        id="address"
                        value={storeSettings.address}
                        onChange={(e) => setStoreSettings({ ...storeSettings, address: e.target.value })}
                      />
                    </div>

                    <Separator />

                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="taxRate">Tax Rate (%)</Label>
                        <Input
                          id="taxRate"
                          type="number"
                          step="0.1"
                          value={storeSettings.taxRate}
                          onChange={(e) => setStoreSettings({ ...storeSettings, taxRate: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="shippingFee">Shipping Fee ($)</Label>
                        <Input
                          id="shippingFee"
                          type="number"
                          step="0.01"
                          value={storeSettings.shippingFee}
                          onChange={(e) => setStoreSettings({ ...storeSettings, shippingFee: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="freeShippingThreshold">Free Shipping Threshold ($)</Label>
                        <Input
                          id="freeShippingThreshold"
                          type="number"
                          step="0.01"
                          value={storeSettings.freeShippingThreshold}
                          onChange={(e) =>
                            setStoreSettings({ ...storeSettings, freeShippingThreshold: e.target.value })
                          }
                        />
                      </div>
                    </div>

                    <Button onClick={handleSaveStoreSettings} className="w-full">
                      Save Store Settings
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="payment" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Payment Methods</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">Stripe</h4>
                          <p className="text-sm text-muted-foreground">Accept credit cards via Stripe</p>
                        </div>
                        <Switch
                          checked={paymentSettings.stripeEnabled}
                          onCheckedChange={(checked) =>
                            setPaymentSettings({ ...paymentSettings, stripeEnabled: checked })
                          }
                        />
                      </div>

                      {paymentSettings.stripeEnabled && (
                        <div className="grid grid-cols-2 gap-4 ml-6">
                          <div className="space-y-2">
                            <Label htmlFor="stripePublicKey">Stripe Public Key</Label>
                            <Input
                              id="stripePublicKey"
                              value={paymentSettings.stripePublicKey}
                              onChange={(e) =>
                                setPaymentSettings({ ...paymentSettings, stripePublicKey: e.target.value })
                              }
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="stripeSecretKey">Stripe Secret Key</Label>
                            <Input
                              id="stripeSecretKey"
                              type="password"
                              value={paymentSettings.stripeSecretKey}
                              onChange={(e) =>
                                setPaymentSettings({ ...paymentSettings, stripeSecretKey: e.target.value })
                              }
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    <Separator />

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">PayPal</h4>
                          <p className="text-sm text-muted-foreground">Accept payments via PayPal</p>
                        </div>
                        <Switch
                          checked={paymentSettings.paypalEnabled}
                          onCheckedChange={(checked) =>
                            setPaymentSettings({ ...paymentSettings, paypalEnabled: checked })
                          }
                        />
                      </div>

                      {paymentSettings.paypalEnabled && (
                        <div className="grid grid-cols-2 gap-4 ml-6">
                          <div className="space-y-2">
                            <Label htmlFor="paypalClientId">PayPal Client ID</Label>
                            <Input
                              id="paypalClientId"
                              value={paymentSettings.paypalClientId}
                              onChange={(e) =>
                                setPaymentSettings({ ...paymentSettings, paypalClientId: e.target.value })
                              }
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="paypalSecret">PayPal Secret</Label>
                            <Input
                              id="paypalSecret"
                              type="password"
                              value={paymentSettings.paypalSecret}
                              onChange={(e) => setPaymentSettings({ ...paymentSettings, paypalSecret: e.target.value })}
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    <Separator />

                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Cash on Delivery</h4>
                        <p className="text-sm text-muted-foreground">Allow customers to pay on delivery</p>
                      </div>
                      <Switch
                        checked={paymentSettings.codEnabled}
                        onCheckedChange={(checked) => setPaymentSettings({ ...paymentSettings, codEnabled: checked })}
                      />
                    </div>

                    <Button onClick={handleSavePaymentSettings} className="w-full">
                      Save Payment Settings
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="display" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Customer Display Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">Show Product Ratings</h4>
                          <p className="text-sm text-muted-foreground">Display star ratings on products</p>
                        </div>
                        <Switch
                          checked={displaySettings.showRatings}
                          onCheckedChange={(checked) =>
                            setDisplaySettings({ ...displaySettings, showRatings: checked })
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">Show Product Reviews</h4>
                          <p className="text-sm text-muted-foreground">Display customer reviews</p>
                        </div>
                        <Switch
                          checked={displaySettings.showReviews}
                          onCheckedChange={(checked) =>
                            setDisplaySettings({ ...displaySettings, showReviews: checked })
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">Show Stock Levels</h4>
                          <p className="text-sm text-muted-foreground">Display remaining stock to customers</p>
                        </div>
                        <Switch
                          checked={displaySettings.showStock}
                          onCheckedChange={(checked) => setDisplaySettings({ ...displaySettings, showStock: checked })}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">Show Sales Badge</h4>
                          <p className="text-sm text-muted-foreground">Display "Sale" badges on discounted items</p>
                        </div>
                        <Switch
                          checked={displaySettings.showSalesBadge}
                          onCheckedChange={(checked) =>
                            setDisplaySettings({ ...displaySettings, showSalesBadge: checked })
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">Enable Wishlist</h4>
                          <p className="text-sm text-muted-foreground">Allow customers to save products to wishlist</p>
                        </div>
                        <Switch
                          checked={displaySettings.enableWishlist}
                          onCheckedChange={(checked) =>
                            setDisplaySettings({ ...displaySettings, enableWishlist: checked })
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">Enable Product Compare</h4>
                          <p className="text-sm text-muted-foreground">Allow customers to compare products</p>
                        </div>
                        <Switch
                          checked={displaySettings.enableCompare}
                          onCheckedChange={(checked) =>
                            setDisplaySettings({ ...displaySettings, enableCompare: checked })
                          }
                        />
                      </div>
                    </div>

                    <Separator />

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="productsPerPage">Products Per Page</Label>
                        <Input
                          id="productsPerPage"
                          type="number"
                          value={displaySettings.productsPerPage}
                          onChange={(e) => setDisplaySettings({ ...displaySettings, productsPerPage: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="featuredProductsCount">Featured Products Count</Label>
                        <Input
                          id="featuredProductsCount"
                          type="number"
                          value={displaySettings.featuredProductsCount}
                          onChange={(e) =>
                            setDisplaySettings({ ...displaySettings, featuredProductsCount: e.target.value })
                          }
                        />
                      </div>
                    </div>

                    <Button onClick={handleSaveDisplaySettings} className="w-full">
                      Save Display Settings
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </AdminGuard>
  )
}
