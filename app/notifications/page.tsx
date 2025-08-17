"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { useNotifications } from "@/contexts/notification-context"
import { NotificationCenter } from "@/components/notifications/notification-center"
import { ProtectedRoute } from "@/components/auth/protected-route"
import { Bell, Mail, Smartphone, Monitor } from "lucide-react"

export default function NotificationsPage() {
  const { preferences, updatePreferences, requestPushPermission } = useNotifications()

  const handlePushPermission = async () => {
    const granted = await requestPushPermission()
    if (granted) {
      updatePreferences({
        push: { ...preferences.push, orderUpdates: true },
      })
    }
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <div className="container py-8">
          <h1 className="text-3xl font-bold mb-8">Notifications</h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Notification Center */}
            <div>
              <NotificationCenter />
            </div>

            {/* Notification Preferences */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Bell className="h-5 w-5" />
                    <span>Notification Preferences</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Email Notifications */}
                  <div>
                    <div className="flex items-center space-x-2 mb-4">
                      <Mail className="h-4 w-4" />
                      <h3 className="font-medium">Email Notifications</h3>
                    </div>
                    <div className="space-y-3 ml-6">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="email-orders">Order updates</Label>
                        <Switch
                          id="email-orders"
                          checked={preferences.email.orderUpdates}
                          onCheckedChange={(checked) =>
                            updatePreferences({
                              email: { ...preferences.email, orderUpdates: checked },
                            })
                          }
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label htmlFor="email-promotions">Promotions & deals</Label>
                        <Switch
                          id="email-promotions"
                          checked={preferences.email.promotions}
                          onCheckedChange={(checked) =>
                            updatePreferences({
                              email: { ...preferences.email, promotions: checked },
                            })
                          }
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label htmlFor="email-newsletters">Newsletters</Label>
                        <Switch
                          id="email-newsletters"
                          checked={preferences.email.newsletters}
                          onCheckedChange={(checked) =>
                            updatePreferences({
                              email: { ...preferences.email, newsletters: checked },
                            })
                          }
                        />
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Push Notifications */}
                  <div>
                    <div className="flex items-center space-x-2 mb-4">
                      <Smartphone className="h-4 w-4" />
                      <h3 className="font-medium">Push Notifications</h3>
                    </div>
                    <div className="space-y-3 ml-6">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="push-orders">Order updates</Label>
                        <Switch
                          id="push-orders"
                          checked={preferences.push.orderUpdates}
                          onCheckedChange={(checked) =>
                            updatePreferences({
                              push: { ...preferences.push, orderUpdates: checked },
                            })
                          }
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label htmlFor="push-promotions">Promotions</Label>
                        <Switch
                          id="push-promotions"
                          checked={preferences.push.promotions}
                          onCheckedChange={(checked) =>
                            updatePreferences({
                              push: { ...preferences.push, promotions: checked },
                            })
                          }
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label htmlFor="push-system">System alerts</Label>
                        <Switch
                          id="push-system"
                          checked={preferences.push.system}
                          onCheckedChange={(checked) =>
                            updatePreferences({
                              push: { ...preferences.push, system: checked },
                            })
                          }
                        />
                      </div>

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handlePushPermission}
                        className="w-full mt-3 bg-transparent"
                      >
                        Enable Browser Notifications
                      </Button>
                    </div>
                  </div>

                  <Separator />

                  {/* In-App Notifications */}
                  <div>
                    <div className="flex items-center space-x-2 mb-4">
                      <Monitor className="h-4 w-4" />
                      <h3 className="font-medium">In-App Notifications</h3>
                    </div>
                    <div className="space-y-3 ml-6">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="inapp-all">Show all notifications</Label>
                        <Switch
                          id="inapp-all"
                          checked={preferences.inApp.all}
                          onCheckedChange={(checked) =>
                            updatePreferences({
                              inApp: { ...preferences.inApp, all: checked },
                            })
                          }
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
