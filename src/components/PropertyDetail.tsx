import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Heart,
  Star,
  Share,
  ChevronLeft,
  ChevronRight,
  Wifi,
  Car,
  Coffee,
  Tv,
  Wind,
  Waves,
} from "lucide-react";
import { Button } from "./ui/button";

interface PropertyDetailProps {
  id?: string;
}

const PropertyDetail = ({ id: propId }: PropertyDetailProps) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const propertyId = propId || id;

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  // Mock property data - in a real app, this would come from an API
  const property = {
    id: propertyId || "1",
    title: "Stunning Beachfront Villa with Ocean Views",
    location: "Malibu, California",
    price: 450,
    rating: 4.9,
    reviewCount: 127,
    host: {
      name: "Sarah Johnson",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah",
      superhost: true,
      joinedYear: 2018,
    },
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
      "https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=800&q=80",
    ],
    description:
      "Escape to this breathtaking beachfront villa where luxury meets tranquility. Wake up to panoramic ocean views, enjoy direct beach access, and relax in this beautifully designed space perfect for your dream vacation.",
    amenities: [
      { icon: Wifi, name: "Wifi" },
      { icon: Car, name: "Free parking" },
      { icon: Coffee, name: "Kitchen" },
      { icon: Tv, name: "TV" },
      { icon: Wind, name: "Air conditioning" },
      { icon: Waves, name: "Beach access" },
    ],
    details: {
      guests: 8,
      bedrooms: 4,
      beds: 6,
      bathrooms: 3,
    },
    reviews: [
      {
        id: 1,
        author: "Michael Chen",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=michael",
        rating: 5,
        date: "November 2024",
        comment:
          "Absolutely stunning property! The ocean views are incredible and the house is even better than the photos. Sarah was an amazing host.",
      },
      {
        id: 2,
        author: "Emma Rodriguez",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=emma",
        rating: 5,
        date: "October 2024",
        comment:
          "Perfect getaway spot. The beach access is amazing and the house has everything you need. Highly recommend!",
      },
    ],
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex(
      (prev) => (prev - 1 + property.images.length) % property.images.length,
    );
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={() => navigate("/")}
              className="flex items-center space-x-2 text-gray-700 hover:text-gray-900"
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Back to listings</span>
            </button>
            <div className="flex items-center space-x-4">
              <button className="flex items-center space-x-2 text-gray-700 hover:text-gray-900">
                <Share className="w-5 h-5" />
                <span>Share</span>
              </button>
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className="flex items-center space-x-2 text-gray-700 hover:text-gray-900"
              >
                <Heart
                  className={`w-5 h-5 ${isFavorite ? "fill-red-500 text-red-500" : ""}`}
                />
                <span>Save</span>
              </button>
            </div>
          </div>
        </div>
      </header>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Title Section */}
        <div className="mb-6">
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">
            {property.title}
          </h1>
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 fill-black text-black" />
              <span className="font-medium">{property.rating}</span>
              <span className="text-gray-500">
                ({property.reviewCount} reviews)
              </span>
            </div>
            <span className="text-gray-500">•</span>
            <span className="text-gray-900 underline">{property.location}</span>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="relative mb-8">
          <div className="aspect-[16/9] rounded-xl overflow-hidden">
            <img
              src={property.images[currentImageIndex]}
              alt={property.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Image Navigation */}
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-md transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-md transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Image Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
            {property.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentImageIndex ? "bg-white" : "bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Host Info */}
            <div className="flex items-center justify-between pb-6 border-b border-gray-200">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-1">
                  Hosted by {property.host.name}
                </h2>
                <p className="text-gray-600">
                  {property.details.guests} guests • {property.details.bedrooms}{" "}
                  bedrooms • {property.details.beds} beds •{" "}
                  {property.details.bathrooms} bathrooms
                </p>
              </div>
              <div className="flex items-center space-x-3">
                {property.host.superhost && (
                  <span className="px-2 py-1 bg-gray-100 text-xs font-medium text-gray-900 rounded">
                    Superhost
                  </span>
                )}
                <img
                  src={property.host.avatar}
                  alt={property.host.name}
                  className="w-12 h-12 rounded-full"
                />
              </div>
            </div>

            {/* Description */}
            <div className="pb-6 border-b border-gray-200">
              <p className="text-gray-700 leading-relaxed">
                {property.description}
              </p>
            </div>

            {/* Amenities */}
            <div className="pb-6 border-b border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                What this place offers
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {property.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <amenity.icon className="w-5 h-5 text-gray-600" />
                    <span className="text-gray-700">{amenity.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <Star className="w-5 h-5 fill-black text-black" />
                <span className="text-xl font-semibold">
                  {property.rating} • {property.reviewCount} reviews
                </span>
              </div>
              <div className="space-y-6">
                {property.reviews.map((review) => (
                  <div key={review.id} className="flex space-x-4">
                    <img
                      src={review.avatar}
                      alt={review.author}
                      className="w-10 h-10 rounded-full flex-shrink-0"
                    />
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-medium text-gray-900">
                          {review.author}
                        </span>
                        <span className="text-gray-500">•</span>
                        <span className="text-gray-500 text-sm">
                          {review.date}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1 mb-2">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-3 h-3 fill-black text-black"
                          />
                        ))}
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="border border-gray-200 rounded-xl p-6 shadow-lg">
                <div className="flex items-baseline space-x-1 mb-4">
                  <span className="text-2xl font-semibold text-gray-900">
                    ${property.price}
                  </span>
                  <span className="text-gray-600">night</span>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="grid grid-cols-2 border border-gray-300 rounded-lg overflow-hidden">
                    <div className="p-3 border-r border-gray-300">
                      <label className="block text-xs font-medium text-gray-900 mb-1">
                        CHECK-IN
                      </label>
                      <input
                        type="date"
                        className="w-full text-sm text-gray-700 bg-transparent border-none outline-none"
                        defaultValue="2024-12-15"
                      />
                    </div>
                    <div className="p-3">
                      <label className="block text-xs font-medium text-gray-900 mb-1">
                        CHECK-OUT
                      </label>
                      <input
                        type="date"
                        className="w-full text-sm text-gray-700 bg-transparent border-none outline-none"
                        defaultValue="2024-12-20"
                      />
                    </div>
                  </div>

                  <div className="border border-gray-300 rounded-lg p-3">
                    <label className="block text-xs font-medium text-gray-900 mb-1">
                      GUESTS
                    </label>
                    <select className="w-full text-sm text-gray-700 bg-transparent border-none outline-none">
                      <option>2 guests</option>
                      <option>3 guests</option>
                      <option>4 guests</option>
                      <option>5 guests</option>
                      <option>6 guests</option>
                      <option>7 guests</option>
                      <option>8 guests</option>
                    </select>
                  </div>
                </div>

                <Button
                  className="w-full bg-[#FF5A5F] hover:bg-[#E04E52] text-white py-3 rounded-lg font-medium mb-4"
                  variant={"outline"}
                  disabled={true}
                >
                  Reserve
                </Button>

                <p className="text-center text-sm text-gray-600 mb-4">
                  You won't be charged yet
                </p>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-700">
                      ${property.price} x 5 nights
                    </span>
                    <span className="text-gray-900">${property.price * 5}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Cleaning fee</span>
                    <span className="text-gray-900">$75</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Service fee</span>
                    <span className="text-gray-900">$150</span>
                  </div>
                  <hr className="my-3" />
                  <div className="flex justify-between font-semibold">
                    <span className="text-gray-900">Total</span>
                    <span className="text-gray-900">
                      ${property.price * 5 + 75 + 150}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;
