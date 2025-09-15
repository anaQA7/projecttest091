import React from 'react';
import { MapPin } from 'lucide-react';
import { Card } from './ui/card';
import { Demographics } from '../types/analytics';

interface DemographicsTabProps {
  demographics: Demographics;
}

const DemographicsTab = ({ demographics }: DemographicsTabProps) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Age Demographics */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Age Demographics</h3>
        <div className="space-y-4">
          {demographics.ageGroups.map((group, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-12 text-sm text-gray-600">{group.range}</div>
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-[#FF5A5F] h-2 rounded-full" 
                    style={{ width: `${group.percentage}%` }}
                  ></div>
                </div>
              </div>
              <div className="text-sm text-gray-900 font-medium">{group.percentage}%</div>
            </div>
          ))}
        </div>
      </Card>

      {/* Top Locations */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Booking Locations</h3>
        <div className="space-y-4">
          {demographics.topLocations.map((location, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span className="text-gray-900">{location.city}</span>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium text-gray-900">{location.bookings} bookings</div>
                <div className="text-xs text-gray-500">${location.revenue.toLocaleString()}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default DemographicsTab;