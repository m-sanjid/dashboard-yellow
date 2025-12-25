"use client";

import { Bar, BarChart, XAxis } from "recharts";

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
import { TrendingDown } from "lucide-react";

const chartData = [
  { quarter: "Q1 2023", federal: 4200, state: 1800 },
  { quarter: "Q2 2023", federal: 4800, state: 2100 },
  { quarter: "Q3 2023", federal: 3900, state: 1650 },
  { quarter: "Q4 2023", federal: 5100, state: 2400 },
  { quarter: "Q1 2024", federal: 4500, state: 1950 },
  { quarter: "Q2 2024", federal: 5200, state: 2300 },
];

const chartConfig = {
  federal: {
    label: "Federal Tax",
    color: "var(--chart-1)",
  },
  state: {
    label: "State Tax",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

export function HatchedBarMultipleChart() {
  return (
    <div className="p-1 border rounded-[16px] bg-neutral-50">

      <Card>
        <CardHeader>
          <CardTitle>
            Tax Payments by Quarter
            <Badge
              variant="outline"
              className="text-red-500 bg-red-500/10 border-none ml-2"
            >
              <TrendingDown className="h-4 w-4" />
              <span>-3.2%</span>
            </Badge>
          </CardTitle>
          <CardDescription>Federal vs State Tax - Last 6 Quarters</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig}>
            <BarChart accessibilityLayer data={chartData}>
              <rect
                x="0"
                y="0"
                width="100%"
                height="85%"
                fill="url(#default-multiple-pattern-dots)"
              />
              <defs>
                <DottedBackgroundPattern />
              </defs>
              <XAxis
                dataKey="quarter"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                tickFormatter={(value) => value.slice(0, 2)}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dashed" />}
              />
              <Bar
                dataKey="federal"
                color="var(--chart-1)"
                fill="var(--color-federal)"
                shape={<CustomHatchedBar isHatched={false} />}
                radius={4}
              />
              <Bar
                dataKey="state"
                fill="var(--color-state)"
                shape={<CustomHatchedBar />}
                radius={4}
              />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}

const CustomHatchedBar = (
  props: React.SVGProps<SVGRectElement> & {
    dataKey?: string;
    isHatched?: boolean;
  }
) => {
  const { fill, x, y, width, height, dataKey } = props;

  const isHatched = props.isHatched ?? true;

  return (
    <>
      <rect
        rx={4}
        x={x}
        y={y}
        width={width}
        height={height}
        stroke="none"
        fill={isHatched ? `url(#hatched-bar-pattern-${dataKey})` : fill}
      />
      <defs>
        <pattern
          key={dataKey}
          id={`hatched-bar-pattern-${dataKey}`}
          x="0"
          y="0"
          width="5"
          height="5"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-45)"
        >
          <rect width="10" height="10" opacity={0.5} fill={fill}></rect>
          <rect width="1" height="10" fill={fill}></rect>
        </pattern>
      </defs>
    </>
  );
};
const DottedBackgroundPattern = () => {
  return (
    <pattern
      id="default-multiple-pattern-dots"
      x="0"
      y="0"
      width="10"
      height="10"
      patternUnits="userSpaceOnUse"
    >
      <circle
        className="dark:text-muted/40 text-muted"
        cx="2"
        cy="2"
        r="1"
        fill="currentColor"
      />
    </pattern>
  );
};
