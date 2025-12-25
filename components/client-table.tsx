import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { FileDown, Users, ArrowRight } from "lucide-react"
import { PrimaryButton } from "@/components/primary-button"

const clients = [
  {
    id: "1",
    name: "Alex Rivera",
    email: "alex@rivera-tech.com",
    avatar: "/diverse-faces.png",
    type: "Individual",
    status: "Completed",
    filingDate: "Aug 12, 2024",
    amount: "$1,200",
  },
  {
    id: "2",
    name: "Sarah Chen",
    email: "sarah.c@design.io",
    avatar: "/diverse-woman-portrait.png",
    type: "Business",
    status: "In Progress",
    filingDate: "Sep 01, 2024",
    amount: "$4,500",
  },
  {
    id: "3",
    name: "Michael Ross",
    email: "m.ross@legal.co",
    avatar: "/man.jpg",
    type: "Business",
    status: "Pending",
    filingDate: "Oct 15, 2024",
    amount: "$3,250",
  },
  {
    id: "4",
    name: "Emma Wilson",
    email: "emma@freelance.net",
    avatar: "/diverse-faces.png",
    type: "Individual",
    status: "Completed",
    filingDate: "Aug 05, 2024",
    amount: "$850",
  },
]

export function ClientTable() {
  return (
    <div className="p-1 border rounded-[16px] bg-neutral-50">
      <Card className="rounded-[12px]">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-lg font-bold">Recent Filings</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">A list of recently processed tax filings for your clients.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center size-12 border rounded-lg border-primary/20 bg-accent justify-center">
              <Users className="h-5 w-5 text-muted-foreground" />
            </div>
            <PrimaryButton intensity={1} iconRight={<FileDown className="size-4" />}>
              Export CSV
            </PrimaryButton>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {clients.map((client) => (
              <div
                key={client.id}
                className="group flex items-center justify-between p-4 rounded-lg border bg-background hover:translate-y-[-2px] transition-all duration-300 relative overflow-hidden"
              >
                <div className="flex items-center gap-4">
                  <Avatar className="h-10 w-10 border">
                    <AvatarImage src={client.avatar || "/placeholder.svg"} />
                    <AvatarFallback>{client.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{client.name}</p>
                    <p className="text-xs text-muted-foreground">{client.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Badge
                    variant="outline"
                    className="bg-primary/10 text-primary border border-primary/30"
                  >
                    {client.type}
                  </Badge>

                  <Badge
                    variant="default"
                    className={
                      client.status === "Completed"
                        ? "bg-green-500/20 text-green-600 border border-green-500"
                        : client.status === "In Progress"
                          ? "bg-blue-500/20 text-blue-600 border border-blue-500"
                          : "bg-yellow-500/20 text-yellow-600 border border-yellow-500"
                    }
                  >
                    {client.status}
                  </Badge>

                  <div className="text-right min-w-[100px]">
                    <p className="font-bold">{client.amount}</p>
                    <p className="text-xs text-muted-foreground">{client.filingDate}</p>
                  </div>

                  <ArrowRight className="text-white p-1 bg-primary rounded-full -rotate-45 blur-sm group-hover:blur-none translate-x-20 group-hover:translate-x-0 transition-all duration-300 size-6" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
