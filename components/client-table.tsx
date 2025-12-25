import { cn } from "@/lib/utils"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, FileDown } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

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
    <Card className="border-none shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="text-lg font-bold">Recent Filings</CardTitle>
          <CardDescription>A list of recently processed tax filings for your clients.</CardDescription>
        </div>
        <Button variant="outline" size="sm" className="gap-2 rounded-lg bg-transparent">
          <FileDown className="h-4 w-4" />
          Export CSV
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-[250px]">Client</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Filing Date</TableHead>
              <TableHead className="text-right">Fees</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {clients.map((client) => (
              <TableRow key={client.id} className="group transition-colors hover:bg-muted/50">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={client.avatar || "/placeholder.svg"} />
                      <AvatarFallback>{client.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="font-medium text-sm">{client.name}</span>
                      <span className="text-[10px] text-muted-foreground">{client.email}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-sm">{client.type}</TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={cn(
                      "rounded-full px-2 py-0 text-[10px] font-medium border-none",
                      client.status === "Completed"
                        ? "bg-green-100 text-green-700"
                        : client.status === "In Progress"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-yellow-100 text-yellow-700",
                    )}
                  >
                    {client.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">{client.filingDate}</TableCell>
                <TableCell className="text-right font-medium text-sm">{client.amount}</TableCell>
                <TableCell>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
