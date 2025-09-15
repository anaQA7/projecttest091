import { AnalyticsData } from '../types/analytics';

export const mockAnalyticsData: AnalyticsData = {
  overview: {
    totalViews: 45672,
    totalBookings: 1234,
    conversionRate: 2.7,
    averageStay: 4.2,
    revenue: 156780,
    growth: 12.5
  },
  demographics: {
    ageGroups: [
      { range: '18-25', percentage: 15, count: 687 },
      { range: '26-35', percentage: 35, count: 1598 },
      { range: '36-45', percentage: 28, count: 1278 },
      { range: '46-55', percentage: 15, count: 685 },
      { range: '55+', percentage: 7, count: 320 }
    ],
    topLocations: [
      { city: 'New York', bookings: 234, revenue: 45600 },
      { city: 'Los Angeles', bookings: 189, revenue: 38900 },
      { city: 'San Francisco', bookings: 156, revenue: 42300 },
      { city: 'Miami', bookings: 134, revenue: 28700 },
      { city: 'Chicago', bookings: 98, revenue: 21400 }
    ]
  },
  performance: {
    topProperties: [
      { id: 1, name: 'Beachfront Villa Malibu', views: 2340, bookings: 89, rating: 4.9 },
      { id: 2, name: 'Downtown Loft NYC', views: 1890, bookings: 76, rating: 4.8 },
      { id: 3, name: 'Mountain Cabin Aspen', views: 1567, bookings: 65, rating: 4.7 },
      { id: 4, name: 'Urban Studio SF', views: 1234, bookings: 54, rating: 4.6 }
    ],
    seasonalTrends: [
      { month: 'Jan', bookings: 89, revenue: 12400 },
      { month: 'Feb', bookings: 76, revenue: 10800 },
      { month: 'Mar', bookings: 134, revenue: 18900 },
      { month: 'Apr', bookings: 156, revenue: 22100 },
      { month: 'May', bookings: 189, revenue: 26700 },
      { month: 'Jun', bookings: 234, revenue: 33200 }
    ]
  }
};