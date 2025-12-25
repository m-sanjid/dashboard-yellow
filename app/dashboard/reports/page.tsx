import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PieChart, BarChart3, Download, FileText, ArrowRight } from "lucide-react"
import { PrimaryButton } from "@/components/primary-button"
import { GlowingLineChart } from "@/components/ui/glowing-line"
import { HatchedBarMultipleChart } from "@/components/ui/hatched-bar-multiple-chart"

const reportData = [
  { label: "Gross Income", value: "$124,500", type: "income" },
  { label: "Adjustments", value: "-$6,500", type: "deduction" },
  { label: "Adjusted Gross Income", value: "$118,000", type: "subtotal" },
  { label: "Deductions", value: "-$28,450", type: "deduction" },
  { label: "Taxable Income", value: "$89,550", type: "subtotal" },
]

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Tax Reports</h2>
          <p className="text-muted-foreground">
            View and export your tax reports.
          </p>
        </div>
        <PrimaryButton intensity={2} iconRight={<Download className="size-5" />}>
          Export All
        </PrimaryButton>
      </div>

      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        <GlowingLineChart />
        <HatchedBarMultipleChart />
      </div>

      {/* Tax Summary */}
      <div className="p-1 border rounded-[16px] bg-neutral-50">
        <Card className="rounded-[12px]">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Tax Summary Report</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">Complete breakdown of your 2024 taxes</p>
            </div>
            <div className="flex items-center size-12 border rounded-lg border-primary/20 bg-accent justify-center">
              <FileText className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {reportData.map((item, index) => (
                <div
                  key={index}
                  className={`group flex justify-between items-center p-4 rounded-lg border relative overflow-hidden hover:translate-y-[-2px] transition-all duration-300 ${item.type === "subtotal" ? "bg-accent/50" : "bg-background"
                    }`}
                >
                  <span className={item.type === "subtotal" ? "font-medium" : ""}>{item.label}</span>
                  <div className="flex items-center gap-3">
                    <span className={`font-bold ${item.type === "deduction" ? "text-red-500" :
                      item.type === "subtotal" ? "text-primary" : ""
                      }`}>
                      {item.value}
                    </span>
                    <ArrowRight className="text-white p-1 bg-primary rounded-full -rotate-45 blur-sm group-hover:blur-none translate-x-20 group-hover:translate-x-0 transition-all duration-300 size-6" />
                  </div>
                </div>
              ))}

              {/* Total */}
              <div className="flex justify-between items-center p-4 rounded-lg bg-primary text-primary-foreground">
                <span className="font-bold text-lg">Estimated Tax</span>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-2xl">$18,240</span>
                  <Badge variant="secondary" className="bg-white/20 text-white border-none">
                    Federal + State
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
