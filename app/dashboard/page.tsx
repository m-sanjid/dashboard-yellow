import { ClientTable } from "@/components/client-table"
import { StatCard } from "@/components/dashboard/stat-card"
import { GlowingLineChart } from "@/components/ui/glowing-line"
import { HatchedBarMultipleChart } from "@/components/ui/hatched-bar-multiple-chart"
import { DollarSign, FileText, TrendingUp, AlertCircle } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Tax Dashboard Overview</h2>
        <p className="text-muted-foreground">
          Welcome back! Here's your tax filing summary for 2024.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Income"
          value="$124,500"
          icon={<DollarSign className="h-4 w-4 text-muted-foreground" />}
          description="+12% from last year"
          badge="+12%"
        />
        <StatCard
          title="Deductions"
          value="$28,450"
          icon={<FileText className="h-4 w-4 text-muted-foreground" />}
          description="14 itemized deductions"
          badge="14"
        />
        <StatCard
          title="Estimated Tax"
          value="$18,240"
          icon={<TrendingUp className="h-4 w-4 text-red-500" />}
          description="Federal + State"
          badge="+18%"
        />
        <StatCard
          title="Filing Status"
          value="In Progress"
          icon={<AlertCircle className="h-4 w-4 text-yellow-500" />}
          description="Due: April 15, 2025"
          badge="Due"
        />
      </div>

      {/* Charts Row */}
      <div className="grid gap-4 md:grid-cols-2">
        <GlowingLineChart />
        <HatchedBarMultipleChart />
      </div>

      {/* Client Table */}
      <ClientTable />
    </div>
  )
}
