import React from "react";
import { Smile } from "lucide-react";

export const Hero = ({ data }) => {
  return (
    <section className="relative min-h-auto flex items-center">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src={data.image}
          alt="April Fool's Day celebration"
          className="w-full h-full object-cover"
        />
        {/* Black overlay */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
        <div className="max-w-2xl">
          <div className="text-white space-y-6">
            <div className="inline-flex items-center gap-2 mb-4 bg-black/50 px-6 py-4 rounded-full">
              <Smile className="w-8 h-8" />
              <span className="text-lg font-semibold">April Fool's</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              {data.title}
            </h1>
            <p className="text-xl md:text-2xl font-medium opacity-95">
              {data.subtitle}
            </p>
            <p className="text-base md:text-lg opacity-90 leading-relaxed">
              {data.description}
            </p>
            <a href="#about" className="bg-white text-orange-500 px-8 py-4 rounded-full font-semibold hover:bg-orange-50 transition-all transform hover:scale-105 shadow-lg mt-6">
              {data.ctaText}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
