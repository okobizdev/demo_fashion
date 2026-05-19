"use client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@radix-ui/react-label";
import { Boxes, ClipboardCheck, ScrollText, ShoppingBag } from "lucide-react";
import React, { useState } from "react";
import { useReactToPrint } from "react-to-print";
import { useStore } from "zustand";
import { Menubar, MenubarMenu, MenubarTrigger } from "@/components/ui/menubar";
import { useRouter } from "next/navigation";
import { makeBDPrice } from "@/utils/helpers";
import { DashboardMetrics } from "@/types/shared";
// import RadialsChart from "@/components/widget/chart/radials";
// import { getOrderReportsByDuration } from "@/services/reports";
// import SelectDuration from "../../../components/widget/SelectDuration";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface SalesDashboardProps {
  counts: DashboardMetrics;
}

export default function AdminDashboard({ counts }: SalesDashboardProps) {
  const [selectRadialsChart, setSelectRadialsChart] = useState("this-year");
  const [selectChartLabel, setSelectChartLabel] = useState("This Year");
  const router = useRouter();

  const chartData = [
    { name: "Total Sales", value: counts.totalSales },
    { name: "Total Orders", value: counts.totalOrders },
    { name: "Total Stock", value: counts.totalStock },
    { name: "Stock Value", value: counts.totalStockValue },
  ];

  return (
    <div>
      <div className="flex flex-col mb-4">
        <div className="p-4 flex flex-col items-center justify-between gap-5">
          <div className="flex items-center justify-between w-full gap-3">
            <Card className="bg-[#47D57E] flex justify-between w-full h-36">
              <div className="flex items-center justify-start pl-6 ">
                <div className="bg-white rounded-sm h-8 w-8 flex justify-center items-center">
                  <ScrollText size={20} />
                </div>
                <CardHeader className="">
                  <CardDescription className="text-white">
                    Total Sales
                  </CardDescription>
                  <CardTitle className="text-white">
                    {makeBDPrice(counts.totalSales)}
                  </CardTitle>
                </CardHeader>
              </div>
            </Card>

            <Card className="flex justify-between w-full h-36">
              <div className="flex items-center justify-start pl-6 ">
                <div className="bg-[#DDFFE2] rounded-sm h-8 w-8 flex justify-center items-center">
                  <ShoppingBag size={20} color="#29CC6A" />
                </div>
                <CardHeader className="">
                  <CardDescription className="">Total Orders</CardDescription>
                  <CardTitle className="">{counts.totalOrders}</CardTitle>
                </CardHeader>
              </div>
            </Card>
          </div>

          <div className="flex items-center justify-between w-full gap-3">
            <Card className="flex justify-between w-full h-36">
              <div className="flex items-center justify-start pl-6 ">
                <div className="bg-[#FFF3DBEE] rounded-sm h-8 w-8 flex justify-center items-center">
                  <ClipboardCheck size={20} color="#FFAA00" />
                </div>
                <CardHeader className="">
                  <CardDescription className="">Total Stock</CardDescription>
                  <CardTitle className="">{counts.totalStock}</CardTitle>
                </CardHeader>
              </div>
            </Card>

            <Card className="flex items-center justify-start pl-6 w-full h-36">
              <div className="bg-[#FFDCF7] rounded-sm h-8 w-8 flex justify-center items-center">
                <Boxes size={20} color="#FF1BCD" />
              </div>
              <CardHeader>
                <CardDescription>Stock Value</CardDescription>
                <CardTitle>{makeBDPrice(counts.totalStockValue)}</CardTitle>
              </CardHeader>
            </Card>
          </div>
        </div>

        {/* ==== Chart Part ==== */}
        <div className="mt-8 px-4">
          <Card className="p-4">
            <CardHeader>
              <CardTitle>Business Summary Chart</CardTitle>
            </CardHeader>
            <CardContent className="h-96">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip
                    formatter={(value: any) =>
                      typeof value === "number" ? makeBDPrice(value) : value
                    }
                  />
                  <Bar dataKey="value" fill="#4F46E5" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
