import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Upload, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function DocumentsPage() {
  const documents = [
    { name: "W-2 - TechCorp Inc.", type: "W-2", status: "Uploaded", date: "Jan 15, 2024" },
    { name: "1099-INT - Chase Bank", type: "1099", status: "Uploaded", date: "Jan 20, 2024" },
    { name: "1099-DIV - Vanguard", type: "1099", status: "Uploaded", date: "Jan 22, 2024" },
    { name: "Mortgage Interest Statement", type: "1098", status: "Pending", date: "-" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Documents</h2>
          <p className="text-muted-foreground">
            Upload and manage your tax documents.
          </p>
        </div>
        <Button>
          <Upload className="mr-2 h-4 w-4" />
          Upload Document
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Uploaded Documents</CardTitle>
          <CardDescription>All your tax-related documents in one place</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {documents.map((doc, index) => (
              <div key={index} className="flex items-center justify-between rounded-lg border p-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{doc.name}</p>
                    <p className="text-xs text-muted-foreground">{doc.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xs text-muted-foreground">{doc.date}</span>
                  {doc.status === "Uploaded" ? (
                    <span className="flex items-center gap-1 text-xs text-green-500">
                      <CheckCircle className="h-3 w-3" /> {doc.status}
                    </span>
                  ) : (
                    <span className="text-xs text-yellow-500">{doc.status}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
