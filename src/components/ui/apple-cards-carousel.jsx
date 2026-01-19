"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export const Carousel = ({ items }) => {
  const [activeCard, setActiveCard] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (ref.current) {
        const scrollPosition = ref.current.scrollLeft;
        const cardWidth = getCardWidth();
        const newActiveCard = Math.round(scrollPosition / cardWidth);
        setActiveCard(newActiveCard);
      }
    };

    ref.current?.addEventListener("scroll", handleScroll);
    return () => ref.current?.removeEventListener("scroll", handleScroll);
  }, []);

  const getCardWidth = () => {
    if (ref.current) {
      const firstCard = ref.current.querySelector('.carousel-card');
      if (firstCard) {
        // Card width + gap (16px = 4 in tailwind)
        return firstCard.offsetWidth + 16;
      }
    }
    return 400; // fallback width
  };

  const handlePrevious = () => {
    if (ref.current && activeCard > 0) {
      const cardWidth = getCardWidth();
      ref.current.scrollLeft -= cardWidth;
    }
  };

  const handleNext = () => {
    if (ref.current && activeCard < items.length - 1) {
      const cardWidth = getCardWidth();
      ref.current.scrollLeft += cardWidth;
    }
  };

  return (
    <div className="relative w-full">
      {/* Previous Button */}
      <button
        onClick={handlePrevious}
        disabled={activeCard === 0}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-50 bg-white rounded-full p-3 shadow-xl hover:shadow-2xl transition-all disabled:opacity-50 disabled:cursor-not-allowed border border-gray-200"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="w-6 h-6 text-gray-800"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
      </button>

      {/* Next Button */}
      <button
        onClick={handleNext}
        disabled={activeCard === items.length - 1}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-50 bg-white rounded-full p-3 shadow-xl hover:shadow-2xl transition-all disabled:opacity-50 disabled:cursor-not-allowed border border-gray-200"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="w-6 h-6 text-gray-800"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
      </button>

      <div
        ref={ref}
        className="flex w-full overflow-x-scroll overscroll-x-auto py-10 md:py-20 scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="flex flex-row justify-start gap-4 pl-4 max-w-7xl mx-auto">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.5,
                  delay: 0.2 * index,
                  ease: "easeOut",
                },
              }}
              className="last:pr-[5%] md:last:pr-[33%] rounded-3xl carousel-card"
            >
              {item}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const Card = ({ card, index }) => {
  return (
    <div className="rounded-3xl bg-white h-80 w-56 md:h-[40rem] md:w-96 overflow-hidden flex flex-col items-start justify-start relative z-10 shadow-xl border border-gray-200 hover:shadow-2xl transition-all duration-300 group">
      <div className="absolute h-full top-0 inset-x-0 bg-gradient-to-b from-black/50 via-transparent to-transparent z-30 pointer-events-none group-hover:from-black/70 group-hover:via-black/50 group-hover:to-black/70 transition-all duration-300" />
      
      {/* Title Section - Always Visible */}
      <div className="relative z-40 p-8">
        <p className="text-white text-sm md:text-base font-medium">
          {card.category}
        </p>
        <p className="text-white text-xl md:text-3xl font-semibold max-w-xs mt-2">
          {card.title}
        </p>
      </div>

      {/* Description - Show on Hover */}
      <div className="absolute bottom-0 left-0 right-0 z-40 p-8 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
        <p className="text-white text-sm md:text-base leading-relaxed">
          {card.description}
        </p>
      </div>

      <img
        src={card.src}
        alt={card.title}
        className={`object-cover absolute z-10 inset-0 w-full h-full ${card.imageScale || ''}`}
      />
    </div>
  );
};

