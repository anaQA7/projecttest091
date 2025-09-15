import React from 'react';
import { Eye, Star } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Performance } from '../types/analytics';

interface PerformanceTabProps {
  performance: Performance;
}

const PerformanceTab = ({ performance }: PerformanceTabProps) => {
  const maxBookings = Math.max(...performance.seasonalTrends.map(t => t.bookings));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Top Performing Properties */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Performing Properties</h3>
        <div className="space-y-4">
          {performance.topProperties.map((property, index) => (
            <div key={property.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-[#FF5A5F] text-white rounded-full flex items-center justify-center text-sm font-medium">
                  {index + 1}
                </div>
                <div>
                  <div className="font-medium text-gray-900">{property.name}</div>
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <Eye className="w-3 h-3" />
                    <span>{property.views}</span>
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    <span>{property.rating}</span>
                  </div>
                </div>
              </div>
              <Badge variant="secondary">{property.bookings} bookings</Badge>
            </div>
          ))}
        </div>
      </Card>

      {/* Seasonal Performance */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Seasonal Performance</h3>
        <div className="space-y-3">
          {performance.seasonalTrends.map((month, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 text-sm text-gray-600">{month.month}</div>
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full" 
                    style={{ width: `${(month.bookings / maxBookings) * 100}%` }}
                  ></div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium text-gray-900">{month.bookings}</div>
                <div className="text-xs text-gray-500">${month.revenue.toLocaleString()}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default PerformanceTab;