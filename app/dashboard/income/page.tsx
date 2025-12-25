import { StatCard } from "@/components/dashboard/stat-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { DollarSign, Briefcase, TrendingUp, Building, Plus, ArrowRight } from "lucide-react"
import { PrimaryButton } from "@/components/primary-button"

const incomeData = [
  {
    id: 1,
    source: "TechCorp Inc.",
    type: "W-2 Wages",
    amount: "$95,000",
    ytd: "$95,000",
    status: "Verified"
  },
  {
    id: 2,
    source: "Freelance Consulting",
    type: "1099-NEC",
    amount: "$22,500",
    ytd: "$22,500",
    status: "Verified"
  },
  {
    id: 3,
    source: "Dividend Income",
    type: "1099-DIV",
    amount: "$3,200",
    ytd: "$3,200",
    status: "Pending"
  },
  {
    id: 4,
    source: "Interest Income",
    type: "1099-INT",
    amount: "$1,600",
    ytd: "$1,600",
    status: "Verified"
  },
]

export default function IncomePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Income Summary</h2>
          <p className="text-muted-foreground">
            Track all your income sources for the tax year.
          </p>
        </div>
        <PrimaryButton intensity={2} iconRight={<Plus className="size-5" />}>
          Add Income
        </PrimaryButton>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="W-2 Wages"
          value="$95,000"
          icon={<Briefcase className="h-4 w-4 text-muted-foreground" />}
          description="TechCorp Inc."
          badge="76%"
        />
        <StatCard
          title="1099 Income"
          value="$22,500"
          icon={<DollarSign className="h-4 w-4 text-muted-foreground" />}
          description="Freelance consulting"
          badge="18%"
        />
        <StatCard
          title="Investment Income"
          value="$4,800"
          icon={<TrendingUp className="h-4 w-4 text-muted-foreground" />}
          description="Dividends & Capital Gains"
          badge="4%"
        />
        <StatCard
          title="Rental Income"
          value="$2,200"
          icon={<Building className="h-4 w-4 text-muted-foreground" />}
          description="Property at 123 Main St"
          badge="2%"
        />
      </div>

      {/* Income Table */}
      <div className="p-1 border rounded-[16px] bg-neutral-50">
        <Card className="rounded-[12px]">
          <CardHeader>
            <CardTitle>Income Sources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {incomeData.map((item) => (
                <div
                  key={item.id}
                  className="group flex items-center justify-between p-4 rounded-lg border bg-background hover:translate-y-[-2px] transition-all duration-300 relative overflow-hidden"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex items-center size-10 border rounded-lg border-primary/20 bg-accent justify-center">
                      <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-medium">{item.source}</p>
                      <p className="text-xs text-muted-foreground">{item.type}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="font-bold">{item.amount}</p>
                      <p className="text-xs text-muted-foreground">YTD: {item.ytd}</p>
                    </div>
                    <Badge
                      variant="default"
                      className={item.status === "Verified"
                        ? "bg-green-500/20 text-green-600 border border-green-500"
                        : "bg-yellow-500/20 text-yellow-600 border border-yellow-500"
                      }
                    >
                      {item.status}
                    </Badge>
                    <ArrowRight className="text-white p-1 bg-primary rounded-full -rotate-45 blur-sm group-hover:blur-none translate-x-20 group-hover:translate-x-0 transition-all duration-300" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
