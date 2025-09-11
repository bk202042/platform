"use client";

import { useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Building2, Home as HomeIcon, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PropertyListing } from "@/lib/types/property";
import Link from "next/link";
import { CompactPropertyCard } from "@/components/property/CompactPropertyCard";

// Animated Tabs component (kept internal to this client component)
function AnimatedTabs({
  tabs,
  activeTab,
  onTabChange,
}: {
  tabs: { id: string; label: string; icon?: React.ReactNode }[];
  activeTab: string;
  onTabChange: (id: string) => void;
}) {
  return (
    <div className="flex space-x-1 rounded-lg bg-white border border-gray-200 p-1 shadow-sm">
      <div className="relative flex">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={cn(
              "relative px-6 py-2 text-sm font-medium transition-all duration-200 z-10 rounded-md",
              activeTab === tab.id
                ? "text-white bg-primary shadow-sm"
                : "text-gray-600 hover:text-gray-900 hover:bg-gray-50",
            )}
          >
            <div className="flex items-center gap-2">
              {tab.icon}
              {tab.label}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// Main Client Component for Featured Properties Section
export function FeaturedPropertiesClient({
  rentProperties,
  buyProperties,
  totalProperties,
}: {
  rentProperties: PropertyListing[];
  buyProperties: PropertyListing[];
  totalProperties: number;
}) {
  const [activeTab, setActiveTab] = useState("rent");

  const tabs = [
    { id: "rent", label: "월세", icon: <Building2 className="h-4 w-4" /> },
    { id: "buy", label: "매매", icon: <HomeIcon className="h-4 w-4" /> },
  ];

  const properties = activeTab === "rent" ? rentProperties : buyProperties;

  return (
    <section className="w-full py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold mb-2 text-gray-900">추천 매물</h2>
            <p className="text-gray-600">
              한국에서 {totalProperties}개 이상의 매물을 확인하세요
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <AnimatedTabs
              tabs={tabs}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          </div>
        </div>

        {/* Properties Carousel */}
        <div className="relative">
          <Carousel
            opts={{
              align: "start",
              loop: properties.length > 5,
              slidesToScroll: 1,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {properties.map((property: PropertyListing, index: number) => (
                <CarouselItem
                  key={property.id}
                  className="pl-2 md:pl-4 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6"
                >
                  <CompactPropertyCard property={property} priority={index < 6} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-6 h-10 w-10 bg-white shadow-lg border border-gray-200 hover:bg-gray-50" />
            <CarouselNext className="hidden md:flex -right-6 h-10 w-10 bg-white shadow-lg border border-gray-200 hover:bg-gray-50" />
          </Carousel>
        </div>

        {/* View All Link */}
        <div className="mt-8 text-center">
          <Link
            href={`/search?propertyType=${activeTab === "rent" ? "월세" : "매매"}`}
            className="group inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium text-lg"
          >
            모든 매물 보기
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
