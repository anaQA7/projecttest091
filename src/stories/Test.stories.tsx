import type { Meta, StoryObj } from '@storybook/react';
import Test from '../components/Test';
import { AnalyticsData } from '../types/analytics';

const meta: Meta<typeof Test> = {
  title: 'Components/Test',
  component: Test,
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    data: {
      control: { type: 'object' },
      description: 'Analytics data object containing overview, demographics, and performance metrics',
    },
    className: {
      control: { type: 'text' },
      description: 'CSS classes for custom styling and layout',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Test>;

export const Default: Story = {
  args: {
    className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8',
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows the complete analytics dashboard with default styling and mock data. Navigate through tabs to explore demographics, performance, trends, and insights sections.',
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
    ],
  },
  performance: {
    topProperties: [
      { id: 1, name: 'Luxury Beach Resort Miami', views: 4500, bookings: 189, rating: 4.9 },
      { id: 2, name: 'Hollywood Hills Villa', views: 3890, bookings: 156, rating: 4.8 },
    ],
    seasonalTrends: [
      { month: 'Jan', bookings: 234, revenue: 45600 },
      { month: 'Feb', bookings: 298, revenue: 58900 },
      { month: 'Mar', bookings: 367, revenue: 72400 },
    ],
  },
};

export const HighPerformanceData: Story = {
  args: {
    data: highPerformanceData,
    className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8',
  },
  argTypes: {
    data: { table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates how the dashboard handles high-performance scenarios with large numbers, positive growth trends, and premium property data.',
      },
    },
  },
};

export const CompactLayout: Story = {
  args: {
    className: 'max-w-4xl mx-auto px-2 py-4',
  },
  argTypes: {
    data: { table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows the component with reduced spacing and container width, suitable for embedding in smaller spaces or mobile-first designs.',
      },
    },
  },
};