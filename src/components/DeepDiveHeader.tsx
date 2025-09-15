import React from "react";
import { Filter, Download } from "lucide-react";
import { Button } from "./ui/button";
import { TimeframeOption } from "../types/analytics";

interface DeepDiveHeaderProps {
  title: string;
  selectedTimeframe: TimeframeOption;
  onTimeframeChange: (timeframe: TimeframeOption) => void;
  onFilter?: () => void;
  onExport?: () => void;
}

const DeepDiveHeader = ({
  title,
  selectedTimeframe,
  onTimeframeChange,
  onFilter,
  onExport,
}: DeepDiveHeaderProps) => {
  return (
    <div className="border-b border-gray-200 bg-white sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
            <p className="text-gray-600 mt-1">
              Comprehensive analytics and insights add and edit text
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <select
              value={selectedTimeframe}
              onChange={(e) =>
                onTimeframeChange(e.target.value as TimeframeOption)
              }
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="1y">Last year</option>
            </select>
            {onFilter && (
              <Button variant="outline" size="sm" onClick={onFilter}>
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            )}
            {onExport && (
              <Button variant="outline" size="sm" onClick={onExport}>
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeepDiveHeader;
