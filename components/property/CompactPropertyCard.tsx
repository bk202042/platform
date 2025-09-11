"use client";

import { memo } from "react";
import Link from "next/link";
import Image from "next/image";
import { PropertyListing } from "@/lib/types/property";
import { Heart } from "lucide-react";

interface CompactPropertyCardProps {
  property: PropertyListing;
  showDistance?: boolean;
  distanceMeters?: number;
  priority?: boolean;
}

// Format price based on property type
const formatPrice = (price: number, type: string) => {
  if (type === "월세") {
    return `$${price.toLocaleString("en-US")}/월`;
  } else {
    return `$${price.toLocaleString("en-US")}`;
  }
};

// Format distance in a human-readable way
const formatDistance = (meters: number) => {
  if (meters < 1000) {
    return `${Math.floor(meters)}m 거리`;
  } else {
    const km = meters / 1000;
    return `${(Math.floor(km * 10) / 10).toFixed(1)}km 거리`;
  }
};

function CompactPropertyCardComponent({
  property,
  showDistance = false,
  distanceMeters,
  priority = false,
}: CompactPropertyCardProps) {
  return (
    <Link href={`/properties/${property.id}`} className="block h-full">
      <div className="group h-full bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
        {/* Image Container with Heart Overlay */}
        <div className="relative">
          <Image
            src={
              property.primary_image ||
              (property.property_images &&
                property.property_images.length > 0 &&
                property.property_images[0].publicUrl) ||
              "/next.svg"
            }
            alt={property.title}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            width={280}
            height={192}
            priority={priority}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          />
          
          {/* Heart Icon Overlay */}
          <button 
            className="absolute top-3 right-3 p-2 bg-white/90 hover:bg-white rounded-full shadow-sm hover:shadow-md transition-all duration-200"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              // Handle favorite functionality here
            }}
          >
            <Heart className="h-4 w-4 text-gray-600 hover:text-red-500 transition-colors" />
          </button>

          {/* Special Offer Badge (if applicable) */}
          {property.price < 1000 && (
            <div className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-medium px-2 py-1 rounded">
              특가
            </div>
          )}
        </div>

        {/* Property Information */}
        <div className="p-4">
          {/* Price */}
          <div className="mb-2">
            <span className="text-xl font-bold text-gray-900">
              {formatPrice(property.price, property.property_type)}
            </span>
          </div>

          {/* Property Details */}
          <div className="mb-2 text-sm text-gray-600">
            <span className="font-medium">{property.bedrooms}침실</span>
            <span className="mx-1">•</span>
            <span className="font-medium">{property.bathrooms}욕실</span>
            <span className="mx-1">•</span>
            <span className="font-medium">{property.square_footage?.toLocaleString()}</span>
            <span className="ml-1">sqft</span>
          </div>

          {/* Address */}
          <div className="text-sm text-gray-500 line-clamp-2">
            {property.address}
            {showDistance && distanceMeters && (
              <span className="ml-2 text-xs font-medium text-primary">
                {formatDistance(distanceMeters)}
              </span>
            )}
          </div>

          {/* Property Title (truncated) */}
          <div className="mt-2 text-sm font-medium text-gray-800 line-clamp-2">
            {property.title}
          </div>
        </div>
      </div>
    </Link>
  );
}

// Memoize the component to prevent unnecessary re-renders
export const CompactPropertyCard = memo(CompactPropertyCardComponent);