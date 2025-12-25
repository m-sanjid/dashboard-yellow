import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Settings, User, Bell, Link2, Shield, ArrowRight, Check } from "lucide-react"
import { PrimaryButton } from "@/components/primary-button"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"

const settingsCards = [
  {
    title: "Filing Status",
    description: "Your tax filing information",
    icon: User,
    items: [
      { label: "Status", value: "Single" },
      { label: "Dependents", value: "0" },
    ],
    action: "Edit Filing Status"
  },
  {
    title: "Tax Profile",
    description: "Personal information for tax filing",
    icon: Settings,
    items: [
      { label: "Name", value: "John Doe" },
      { label: "SSN", value: "***-**-1234" },
    ],
    action: "Edit Profile"
  },
  {
    title: "Integrations",
    description: "Connect your financial accounts",
    icon: Link2,
    items: [
      { label: "Bank Accounts", value: "2 Connected", status: "success" },
      { label: "Brokerage", value: "1 Connected", status: "success" },
    ],
    action: "Manage Integrations"
  },
  {
    title: "Notifications",
    description: "Email and alert preferences",
    icon: Bell,
    items: [
      { label: "Email Reminders", value: "Enabled", status: "success" },
      { label: "Deadline Alerts", value: "Enabled", status: "success" },
    ],
    action: "Notification Settings"
  },
]

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Settings</h2>
          <p className="text-muted-foreground">
            Manage your tax profile and preferences.
          </p>
        </div>
        <PrimaryButton intensity={2} iconRight={<Shield className="size-5" />}>
          Security
        </PrimaryButton>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {settingsCards.map((card, index) => (
          <div key={index} className="p-1 group border rounded-[16px] bg-neutral-50 hover:translate-y-[-4px] transition-all duration-300">
            <Card className="rounded-[12px]">
              <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <div>
                  <CardTitle className="text-lg">{card.title}</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">{card.description}</p>
                </div>
                <div className="flex items-center size-12 border rounded-lg border-primary/20 bg-accent justify-center">
                  <card.icon className="h-5 w-5 text-muted-foreground" />
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {card.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex justify-between items-center p-3 rounded-lg bg-accent/30">
                    <span className="text-sm text-muted-foreground">{item.label}</span>
                    <div className="flex items-center gap-2">
                      {"status" in item && item.status === "success" && (
                        <Check className="h-4 w-4 text-green-500" />
                      )}
                      <span className={`text-sm font-medium ${"status" in item && item.status === "success" ? "text-green-600" : ""}`}>
                        {item.value}
                      </span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
            <div className="p-4 flex items-center justify-between relative overflow-hidden">
              <span className="text-sm font-medium text-muted-foreground">{card.action}</span>
              <Badge variant="default" className="bg-primary/20 border border-primary">
                Edit
              </Badge>
              <ArrowRight className="text-white p-1 bg-primary rounded-full -rotate-45 absolute right-0 blur-sm group-hover:blur-none bottom-0 translate-x-30 group-hover:translate-x-0 transition-all duration-300" />
            </div>
          </div>
        ))}
      </div>

      {/* Danger Zone */}
      <div className="p-1 border border-red-200 rounded-[16px] bg-red-50">
        <Card className="rounded-[12px] border-red-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle className="text-lg text-red-600">Danger Zone</CardTitle>
              <p className="text-sm text-red-500/80 mt-1">Irreversible actions</p>
            </div>
            <div className="flex items-center size-12 border rounded-lg border-red-200 bg-red-100 justify-center">
              <Shield className="h-5 w-5 text-red-500" />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center p-3 rounded-lg bg-red-100/50">
              <div>
                <p className="text-sm font-medium">Delete Tax Data</p>
                <p className="text-xs text-muted-foreground">Remove all your tax information permanently</p>
              </div>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Badge variant="destructive" className="cursor-pointer hover:bg-red-600 hover:text-white">
                    Delete
                  </Badge>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This action cannot be undone. This will permanently delete your account and remove your data from our servers.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction variant="destructive">Continue</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
            <div className="flex justify-between items-center p-3 rounded-lg bg-red-100/50">
              <div>
                <p className="text-sm font-medium">Close Account</p>
                <p className="text-xs text-muted-foreground">Permanently delete your account</p>
              </div>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Badge variant="destructive" className="cursor-pointer hover:bg-red-600 hover:text-white">
                    Close
                  </Badge>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This action cannot be undone. This will permanently delete your account and remove your data from our servers.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction variant="destructive">Continue</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
