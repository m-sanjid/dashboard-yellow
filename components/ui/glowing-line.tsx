"use client";

import { CartesianGrid, Line, LineChart, XAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Badge } from "@/components/ui/badge";
import { TrendingUp } from "lucide-react";

const chartData = [
  { month: "January", income: 8500, deductions: 1200 },
  { month: "February", income: 9200, deductions: 1450 },
  { month: "March", income: 10100, deductions: 2100 },
  { month: "April", income: 11500, deductions: 1800 },
  { month: "May", income: 9800, deductions: 2400 },
  { month: "June", income: 12400, deductions: 3200 },
  { month: "July", income: 10200, deductions: 1900 },
  { month: "August", income: 11800, deductions: 2600 },
  { month: "September", income: 10500, deductions: 2100 },
  { month: "October", income: 13200, deductions: 3400 },
  { month: "November", income: 12100, deductions: 2800 },
  { month: "December", income: 14500, deductions: 4500 },
];

const chartConfig = {
  income: {
    label: "Income",
    color: "var(--chart-2)",
  },
  deductions: {
    label: "Deductions",
    color: "var(--chart-5)",
  },
} satisfies ChartConfig;

export function GlowingLineChart() {
  return (
    <div className="p-1 border rounded-[16px] bg-neutral-50">

      <Card>
        <CardHeader>
          <CardTitle>
            Income vs Deductions
            <Badge
              variant="outline"
              className="text-green-500 bg-green-500/10 border-none ml-2"
            >
              <TrendingUp className="h-4 w-4" />
              <span>+12.4%</span>
            </Badge>
          </CardTitle>
          <CardDescription>Monthly overview for Tax Year 2024</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig}>
            <LineChart
              accessibilityLayer
              data={chartData}
              margin={{
                left: 12,
                right: 12,
              }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => value.slice(0, 3)}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent />}
              />
              <Line
                dataKey="income"
                type="bump"
                stroke="var(--chart-2)"
                dot={false}
                strokeWidth={2}
                filter="url(#rainbow-line-glow)"
              />
              <Line
                dataKey="deductions"
                type="bump"
                stroke="var(--chart-5)"
                dot={false}
                strokeWidth={2}
                filter="url(#rainbow-line-glow)"
              />
              <defs>
                <filter
                  id="rainbow-line-glow"
                  x="-20%"
                  y="-20%"
                  width="140%"
                  height="140%"
                >
                  <feGaussianBlur stdDeviation="10" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
