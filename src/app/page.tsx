import React from "react";
import { HeroBanner } from "@/components/home/HeroBanner";
import { CategorySlider } from "@/components/home/CategorySlider";
import { TrendingFashion } from "@/components/home/TrendingFashion";
import { PromoBanner } from "@/components/home/PromoBanner";
import { Advantages } from "@/components/home/Advantages";
import { Testimonials } from "@/components/home/Testimonials";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <HeroBanner />
      <CategorySlider />
      <TrendingFashion />
      <PromoBanner />
      <Advantages />
      <Testimonials />
    </div>
  );
}
