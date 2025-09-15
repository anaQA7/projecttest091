import React, { useState } from 'react';
import PropertyCard from './PropertyCard';

interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  rating: number;
  reviewCount: number;
  images: string[];
  isFavorite: boolean;
}

const PropertyGrid = () => {
  // Mock data for properties
  const [properties, setProperties] = useState<Property[]>([
    {
      id: '1',
      title: 'Cozy Downtown Apartment',
      location: 'New York, NY',
      price: 120,
      rating: 4.8,
      reviewCount: 127,
      images: [
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&q=80',
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&q=80',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&q=80'
      ],
      isFavorite: false
    },
    {
      id: '2',
      title: 'Modern Loft with City Views',
      location: 'San Francisco, CA',
      price: 180,
      rating: 4.9,
      reviewCount: 89,
      images: [
        'https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=400&q=80',
        'https://images.unsplash.com/photo-1560448075-bb485b067938?w=400&q=80',
        'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400&q=80'
      ],
      isFavorite: true
    },
    {
      id: '3',
      title: 'Charming Studio Near Beach',
      location: 'Miami, FL',
      price: 95,
      rating: 4.6,
      reviewCount: 203,
      images: [
        'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&q=80',
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&q=80',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&q=80'
      ],
      isFavorite: false
    },
    {
      id: '4',
      title: 'Luxury Penthouse Suite',
      location: 'Los Angeles, CA',
      price: 350,
      rating: 5.0,
      reviewCount: 45,
      images: [
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&q=80',
        'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400&q=80',
        'https://images.unsplash.com/photo-1560448075-bb485b067938?w=400&q=80'
      ],
      isFavorite: false
    },
    {
      id: '5',
      title: 'Historic Brownstone',
      location: 'Boston, MA',
      price: 140,
      rating: 4.7,
      reviewCount: 156,
      images: [
        'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&q=80',
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&q=80',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&q=80'
      ],
      isFavorite: true
    },
    {
      id: '6',
      title: 'Mountain Cabin Retreat',
      location: 'Denver, CO',
      price: 110,
      rating: 4.8,
      reviewCount: 92,
      images: [
        'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&q=80',
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&q=80',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&q=80'
      ],
      isFavorite: false
    },
    {
      id: '7',
      title: 'Waterfront Condo',
      location: 'Seattle, WA',
      price: 160,
      rating: 4.5,
      reviewCount: 178,
      images: [
        'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=400&q=80',
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&q=80',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&q=80'
      ],
      isFavorite: false
    },
    {
      id: '8',
      title: 'Garden View Apartment',
      location: 'Portland, OR',
      price: 85,
      rating: 4.4,
      reviewCount: 134,
      images: [
        'https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=400&q=80',
        'https://images.unsplash.com/photo-1560448075-bb485b067938?w=400&q=80',
        'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400&q=80'
      ],
      isFavorite: false
    }
  ]);

  const handleFavoriteToggle = (propertyId: string) => {
    setProperties(prevProperties =>
      prevProperties.map(property =>
        property.id === propertyId
          ? { ...property, isFavorite: !property.isFavorite }
          : property
      )
    );
  };

  return (
    <div className="bg-white">
      {/* Results Summary */}
      <div className="mb-6">
        <p className="text-sm text-gray-600">
          {properties.length} stays • Dec 15 – 20 • 2 guests
        </p>
      </div>

      {/* Property Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-6">
        {properties.map((property) => (
          <PropertyCard
            key={property.id}
            id={property.id}
            title={property.title}
            location={property.location}
            price={property.price}
            rating={property.rating}
            reviewCount={property.reviewCount}
            images={property.images}
            isFavorite={property.isFavorite}
            onFavoriteToggle={handleFavoriteToggle}
          />
        ))}
      </div>

      {/* Load More Button */}
      <div className="mt-8 text-center">
        <button className="px-6 py-3 border border-gray-900 text-gray-900 rounded-lg hover:bg-gray-50 transition-colors font-medium">
          Show more
        </button>
      </div>
    </div>
  );
};

export default PropertyGrid;