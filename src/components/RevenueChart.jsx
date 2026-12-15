
import { useState } from "react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const weeklyData = [
  { name: "Mon", revenue: 4200, sales: 28 },
  { name: "Tue", revenue: 5800, sales: 39 },
  { name: "Wed", revenue: 4900, sales: 33 },
  { name: "Thu", revenue: 7600, sales: 51 },
  { name: "Fri", revenue: 6400, sales: 44 },
  { name: "Sat", revenue: 9200, sales: 68 },
  { name: "Sun", revenue: 8100, sales: 59 },
];

const monthlyData = [
  { name: "Jan", revenue: 18000, sales: 120 },
  { name: "Feb", revenue: 22000, sales: 145 },
  { name: "Mar", revenue: 19500, sales: 132 },
  { name: "Apr", revenue: 28000, sales: 185 },
  { name: "May", revenue: 31000, sales: 210 },
  { name: "Jun", revenue: 27000, sales: 190 },
  { name: "Jul", revenue: 36000, sales: 245 },
  { name: "Aug", revenue: 33000, sales: 225 },
  { name: "Sep", revenue: 41000, sales: 280 },
  { name: "Oct", revenue: 38000, sales: 260 },
  { name: "Nov", revenue: 46000, sales: 315 },
  { name: "Dec", revenue: 52000, sales: 360 },
];

export default function RevenueChart({ darkMode }) {
  // Real React state for the Weekly / Monthly dropdown
  const [period, setPeriod] = useState("weekly");

  // Select chart data according to the chosen period
  const data = period === "weekly" ? weeklyData : monthlyData;

  return (
    <div className="chart-card">
      <div className="chart-header">
        <div>
          <h3>Revenue & Sales Overview</h3>
          <p>Track your business performance over time</p>
        </div>

        <select
          className="chart-select"
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
        >
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
        </select>
      </div>

      <div className="chart-legend-note">
        <span>
          <i className="legend-dot revenue-dot" />
          Revenue (₹)
        </span>

        <span>
          <i className="legend-dot sales-dot" />
          Sales
        </span>
      </div>

      <div className="chart-area">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{
              top: 10,
              right: 10,
              left: 0,
              bottom: 0,
            }}
          >
            <defs>
              <linearGradient
                id="revenueGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#D65D87"
                  stopOpacity={0.28}
                />
                <stop
                  offset="95%"
                  stopColor="#D65D87"
                  stopOpacity={0.01}
                />
              </linearGradient>

              <linearGradient
                id="salesGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#C49A4A"
                  stopOpacity={0.2}
                />
                <stop
                  offset="95%"
                  stopColor="#C49A4A"
                  stopOpacity={0.01}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="4 4"
              vertical={false}
              stroke={darkMode ? "#443542" : "#EEE5E9"}
            />

            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{
                fill: darkMode ? "#BBAFBA" : "#8A7A85",
                fontSize: 12,
              }}
              dy={10}
            />

            <YAxis
              yAxisId="left"
              axisLine={false}
              tickLine={false}
              tick={{
                fill: darkMode ? "#BBAFBA" : "#8A7A85",
                fontSize: 11,
              }}
              tickFormatter={(value) => `₹${value / 1000}k`}
              width={48}
            />

            <YAxis
              yAxisId="right"
              orientation="right"
              hide
            />

            <Tooltip
              contentStyle={{
                background: darkMode ? "#302431" : "#FFFFFF",
                border: `1px solid ${
                  darkMode ? "#51404F" : "#F0DCE4"
                }`,
                borderRadius: "12px",
                color: darkMode ? "#FFF5F5" : "#54243F",
              }}
              formatter={(value, name) =>
                name === "Revenue"
                  ? [
                      `₹${Number(value).toLocaleString("en-IN")}`,
                      name,
                    ]
                  : [value, name]
              }
            />

            <Area
              yAxisId="left"
              type="monotone"
              dataKey="revenue"
              name="Revenue"
              stroke="#D65D87"
              strokeWidth={3}
              fill="url(#revenueGradient)"
              activeDot={{ r: 6 }}
            />

            <Area
              yAxisId="right"
              type="monotone"
              dataKey="sales"
              name="Sales"
              stroke="#C49A4A"
              strokeWidth={2.5}
              fill="url(#salesGradient)"
              activeDot={{ r: 5 }}
            />

            <Legend />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
