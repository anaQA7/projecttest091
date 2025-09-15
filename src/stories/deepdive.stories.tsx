import type { Meta, StoryObj } from '@storybook/react';
import DeepDive from '../components/DeepDive';
import { AnalyticsData } from '../types/analytics';

const meta: Meta<typeof DeepDive> = {
  title: 'Components/DeepDive',
  component: DeepDive,
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    title: {
      control: { type: 'text' },
      description: 'The main title displayed in the header',
    },
    selectedTimeframe: {
      control: { type: 'select' },
      options: ['7d', '30d', '90d', '1y'],
      description: 'Controls the timeframe for data display',
    },
    onTimeframeChange: {
      action: 'timeframeChanged',
      description: 'Callback when timeframe selection changes',
    },
    onFilter: {
      action: 'filterClicked',
      description: 'Callback when filter button is clicked',
    },
    onExport: {
      action: 'exportClicked',
      description: 'Callback when export button is clicked',
    },
  },
};

export default meta;
type Story = StoryObj<typeof DeepDive>;

export const Default: Story = {
  args: {
    title: 'Property Market Deep Dive Analysis',
    selectedTimeframe: '30d',
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows the complete analytics dashboard with all tabs and default mock data. Users can interact with timeframe selection and tab navigation.',
      },
    },
  },
};

const highPerformanceData: AnalyticsData = {
  overview: {
    totalViews: 125000,
    totalBookings: 3890,
    conversionRate: 3.1,
    averageStay: 5.8,
    revenue: 487500,
    growth: 28.7,
  },
  demographics: {
    ageGroups: [
      { range: '18-25', percentage: 22, count: 1200 },
      { range: '26-35', percentage: 38, count: 2100 },
      { range: '36-45', percentage: 25, count: 1380 },
      { range: '46-55', percentage: 12, count: 660 },
      { range: '55+', percentage: 3, count: 165 },
    ],
    topLocations: [
      { city: 'Miami', bookings: 456, revenue: 89200 },
      { city: 'Los Angeles', bookings: 398, revenue: 76800 },
      { city: 'New York', bookings: 367, revenue: 72400 },
      { city: 'San Francisco', bookings: 298, revenue: 68900 },
      { city: 'Austin', bookings: 234, revenue: 45600 },
    ],
  },
  performance: {
    topProperties: [
      { id: 1, name: 'Luxury Beach Resort Miami', views: 4500, bookings: 189, rating: 4.9 },
      { id: 2, name: 'Hollywood Hills Villa', views: 3890, bookings: 156, rating: 4.8 },
      { id: 3, name: 'Manhattan Penthouse', views: 3456, bookings: 134, rating: 4.9 },
    ],
    seasonalTrends: [
      { month: 'Jan', bookings: 234, revenue: 45600 },
      { month: 'Feb', bookings: 298, revenue: 58900 },
      { month: 'Mar', bookings: 367, revenue: 72400 },
      { month: 'Apr', bookings: 456, revenue: 89200 },
      { month: 'May', bookings: 523, revenue: 98700 },
      { month: 'Jun', bookings: 589, revenue: 112800 },
    ],
  },
};

export const HighPerformanceData: Story = {
  args: {
    title: 'Q2 Performance Analysis - Record Breaking Results',
    selectedTimeframe: '90d',
    data: highPerformanceData,
  },
  argTypes: {
    selectedTimeframe: { table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates the dashboard with high-performance metrics, showing how the component handles larger numbers and positive growth trends.',
      },
    },
  },
};

const lowPerformanceData: AnalyticsData = {
  overview: {
    totalViews: 12500,
    totalBookings: 234,
    conversionRate: 1.9,
    averageStay: 2.8,
    revenue: 34200,
    growth: -8.3,
  },
  demographics: {
    ageGroups: [
      { range: '18-25', percentage: 8, count: 89 },
      { range: '26-35', percentage: 28, count: 312 },
      { range: '36-45', percentage: 35, count: 390 },
      { range: '46-55', percentage: 20, count: 223 },
      { range: '55+', percentage: 9, count: 100 },
    ],
    topLocations: [
      { city: 'Chicago', bookings: 45, revenue: 8900 },
      { city: 'Detroit', bookings: 34, revenue: 6700 },
      { city: 'Cleveland', bookings: 28, revenue: 5400 },
      { city: 'Milwaukee', bookings: 23, revenue: 4500 },
      { city: 'Indianapolis', bookings: 19, revenue: 3800 },
    ],
  },
  performance: {
    topProperties: [
      { id: 1, name: 'Budget City Apartment', views: 890, bookings: 23, rating: 4.2 },
      { id: 2, name: 'Suburban Family Home', views: 567, bookings: 19, rating: 4.1 },
      { id: 3, name: 'Downtown Studio', views: 445, bookings: 15, rating: 4.0 },
    ],
    seasonalTrends: [
      { month: 'Jan', bookings: 45, revenue: 8900 },
      { month: 'Feb', bookings: 38, revenue: 7500 },
      { month: 'Mar', bookings: 42, revenue: 8200 },
      { month: 'Apr', bookings: 39, revenue: 7700 },
      { month: 'May', bookings: 35, revenue: 6900 },
      { month: 'Jun', bookings: 32, revenue: 6300 },
    ],
  },
};

export const LowPerformanceData: Story = {
  args: {
    title: 'Market Recovery Analysis - Building Back',
    selectedTimeframe: '30d',
    data: lowPerformanceData,
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows how the dashboard presents data during challenging periods, including negative growth and lower conversion rates.',
      },
    },
  },
};

export const InteractiveFeatures: Story = {
  args: {
    title: 'Interactive Dashboard Demo',
    selectedTimeframe: '7d',
    onFilter: () => {},
    onExport: () => {},
  },
  parameters: {
    docs: {
      description: {
        story: 'Showcases the full interactive experience with filter and export buttons enabled. All timeframe options are available for testing.',
      },
    },
  },
};

const minimalData: AnalyticsData = {
  overview: {
    totalViews: 156,
    totalBookings: 3,
    conversionRate: 1.9,
    averageStay: 1.5,
    revenue: 890,
    growth: 0,
  },
  demographics: {
    ageGroups: [
      { range: '26-35', percentage: 67, count: 2 },
      { range: '36-45', percentage: 33, count: 1 },
    ],
    topLocations: [
      { city: 'Small Town', bookings: 2, revenue: 600 },
      { city: 'Rural Area', bookings: 1, revenue: 290 },
    ],
  },
  performance: {
    topProperties: [
      { id: 1, name: 'Cozy Cottage', views: 89, bookings: 2, rating: 4.5 },
      { id: 2, name: 'Tiny House', views: 67, bookings: 1, rating: 4.0 },
    ],
    seasonalTrends: [
      { month: 'Jun', bookings: 3, revenue: 890 },
    ],
  },
};

export const MinimalDataSet: Story = {
  args: {
    title: 'New Market Analysis - Limited Data',
    selectedTimeframe: '7d',
    data: minimalData,
  },
  argTypes: {
    onFilter: { table: { disable: true } },
    onExport: { table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        story: 'Tests the component\'s behavior with minimal data sets, useful for new markets or startup scenarios.',
      },
    },
  },
};