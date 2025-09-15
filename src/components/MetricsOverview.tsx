import React from "react";
import {
  TrendingUp,
  TrendingDown,
  BarChart3,
  Eye,
  Calendar,
} from "lucide-react";
import { Card } from "./ui/card";
import { OverviewMetrics } from "../types/analytics";

interface MetricsOverviewProps {
  metrics: OverviewMetrics;
}

const MetricsOverview = ({ metrics }: MetricsOverviewProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold text-gray-900">
              {metrics.totalViews.toLocaleString()}
            </p>
            <p className="text-sm text-gray-600">Total Views</p>
          </div>

          <div className="p-3 bg-blue-100 rounded-full">
            <Eye className="w-6 h-6 text-blue-600" />
          </div>
        </div>
        <div className="flex items-center mt-2">
          <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
          <span className="text-sm text-green-600">+{metrics.growth}%</span>
        </div>
      </Card>
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Total Bookings</p>
            <p className="text-2xl font-bold text-gray-900">
              {metrics.totalBookings.toLocaleString()}
            </p>
          </div>
          <div className="p-3 bg-green-100 rounded-full">
            <Calendar className="w-6 h-6 text-green-600" />
          </div>
        </div>
        <div className="flex items-center mt-2">
          <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
          <span className="text-sm text-green-600">+8.2%</span>
        </div>
      </Card>
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Conversion Rate</p>
            <p className="text-2xl font-bold text-gray-900">
              {metrics.conversionRate}%
            </p>
          </div>
          <div className="p-3 bg-purple-100 rounded-full">
            <BarChart3 className="w-6 h-6 text-purple-600" />
          </div>
        </div>
        <div className="flex items-center mt-2">
          <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
          <span className="text-sm text-red-600">-0.3%</span>
        </div>
      </Card>
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Total Revenue</p>
            <p className="text-2xl font-bold text-gray-900">
              ${metrics.revenue.toLocaleString()}
            </p>
          </div>
          <div className="p-3 bg-[#FF5A5F]/10 rounded-full">
            <TrendingUp className="w-6 h-6 text-[#FF5A5F]" />
          </div>
        </div>
        <div className="flex items-center mt-2">
          <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
          <span className="text-sm text-green-600">+15.7%</span>
        </div>
      </Card>
    </div>
  );
};

export default MetricsOverview;
