import React, { useState } from 'react';
import DeepDiveHeader from './DeepDiveHeader';
import Test from './Test';
import { AnalyticsData, TimeframeOption } from '../types/analytics';
import { mockAnalyticsData } from '../data/mockAnalytics';

interface DeepDiveProps {
  title?: string;
  data?: AnalyticsData;
  selectedTimeframe?: TimeframeOption;
  onTimeframeChange?: (timeframe: TimeframeOption) => void;
  onFilter?: () => void;
  onExport?: () => void;
}

const DeepDive = ({ 
  title = "Property Market Deep Dive Analysis",
  data = mockAnalyticsData,
  selectedTimeframe: controlledTimeframe,
  onTimeframeChange,
  onFilter,
  onExport
}: DeepDiveProps) => {
  const [internalTimeframe, setInternalTimeframe] = useState<TimeframeOption>('30d');
  
  const selectedTimeframe = controlledTimeframe || internalTimeframe;
  const handleTimeframeChange = onTimeframeChange || setInternalTimeframe;

  return (
    <div className="bg-white min-h-screen">
      <DeepDiveHeader
        title={title}
        selectedTimeframe={selectedTimeframe}
        onTimeframeChange={handleTimeframeChange}
        onFilter={onFilter}
        onExport={onExport}
      />

      <Test data={data} />
    </div>
  );
};

export default DeepDive;