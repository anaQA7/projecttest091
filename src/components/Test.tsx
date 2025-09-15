import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card } from './ui/card';
import { TrendingUp, Users, Heart } from 'lucide-react';
import MetricsOverview from './MetricsOverview';
import DemographicsTab from './DemographicsTab';
import PerformanceTab from './PerformanceTab';
import { AnalyticsData } from '../types/analytics';
import { mockAnalyticsData } from '../data/mockAnalytics';

interface TestProps {
  data?: AnalyticsData;
  className?: string;
}

const Test = ({ 
  data = mockAnalyticsData,
  className = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
}: TestProps) => {
  return (
    <div className={className}>
      <MetricsOverview metrics={data.overview} />

      <Tabs defaultValue="demographics" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="demographics">Demographics</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
          <TabsTrigger value="insights">Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="demographics" className="space-y-6">
          <DemographicsTab demographics={data.demographics} />
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <PerformanceTab performance={data.performance} />
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Market Trends Analysis</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <TrendingUp className="w-8 h-8 text-green-600" />
                </div>
                <h4 className="font-medium text-gray-900 mb-2">Growing Demand</h4>
                <p className="text-sm text-gray-600">Beach and mountain properties seeing 25% increase in bookings</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users className="w-8 h-8 text-blue-600" />
                </div>
                <h4 className="font-medium text-gray-900 mb-2">Longer Stays</h4>
                <p className="text-sm text-gray-600">Average stay duration increased from 3.2 to 4.2 nights</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Heart className="w-8 h-8 text-purple-600" />
                </div>
                <h4 className="font-medium text-gray-900 mb-2">Higher Satisfaction</h4>
                <p className="text-sm text-gray-600">Guest satisfaction scores improved by 0.3 points to 4.7/5</p>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="insights" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Insights</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#FF5A5F] rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-medium text-gray-900">Peak Booking Season</h4>
                    <p className="text-sm text-gray-600">May-June shows highest conversion rates at 3.2%</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-medium text-gray-900">Mobile Traffic</h4>
                    <p className="text-sm text-gray-600">68% of bookings now come from mobile devices</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-medium text-gray-900">Repeat Customers</h4>
                    <p className="text-sm text-gray-600">32% of bookings are from returning guests</p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recommendations</h3>
              <div className="space-y-4">
                <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <h4 className="font-medium text-yellow-800 mb-1">Optimize Mobile Experience</h4>
                  <p className="text-sm text-yellow-700">Focus on mobile booking flow improvements</p>
                </div>
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <h4 className="font-medium text-blue-800 mb-1">Expand Beach Properties</h4>
                  <p className="text-sm text-blue-700">High demand for coastal accommodations</p>
                </div>
                <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                  <h4 className="font-medium text-green-800 mb-1">Loyalty Program</h4>
                  <p className="text-sm text-green-700">Implement rewards for repeat customers</p>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Test;