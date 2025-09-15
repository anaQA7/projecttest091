export interface OverviewMetrics {
  totalViews: number;
  totalBookings: number;
  conversionRate: number;
  averageStay: number;
  revenue: number;
  growth: number;
}

export interface AgeGroup {
  range: string;
  percentage: number;
  count: number;
}

export interface Location {
  city: string;
  bookings: number;
  revenue: number;
}

export interface Demographics {
  ageGroups: AgeGroup[];
  topLocations: Location[];
}

export interface Property {
  id: number;
  name: string;
  views: number;
  bookings: number;
  rating: number;
}

export interface SeasonalTrend {
  month: string;
  bookings: number;
  revenue: number;
}

export interface Performance {
  topProperties: Property[];
  seasonalTrends: SeasonalTrend[];
}

export interface AnalyticsData {
  overview: OverviewMetrics;
  demographics: Demographics;
  performance: Performance;
}

export type TimeframeOption = '7d' | '30d' | '90d' | '1y';