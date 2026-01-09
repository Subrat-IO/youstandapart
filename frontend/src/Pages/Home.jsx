import React, { useEffect, useRef, useState } from "react";
import Navbar from "../Components/Navbar/Navbar.jsx";
import Hero from "../Components/HeroSection/HeroSection.jsx";
import CourseSection from "../Components/CourseSection/CourseSection.jsx";
import StatSection from "../Components/StatSection/StatSection.jsx";
import CourseCategories from "../Components/Categories.jsx/Categories.jsx";
import KnowMore from "../Components/KnowMore/KnowMore.jsx";
import TestimonialCard from "../Components/TestiMonial/TestiMonial.jsx";
import Newsletter from "../Components/NewsLater/NewsLater.jsx";

function Home() {
  const [visibleSections, setVisibleSections] = useState(new Set());
  const sectionsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = sectionsRef.current.indexOf(entry.target);
            setVisibleSections((prev) => new Set([...prev, index]));
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => {
      sectionsRef.current.forEach((section) => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  const addToRefs = (el) => {
    if (el && !sectionsRef.current.includes(el)) {
      sectionsRef.current.push(el);
    }
  };

  const getAnimationClass = (index, animationType) => {
    const isVisible = visibleSections.has(index);
    const baseClasses = "transition-all duration-1000 ease-out";

    if (!isVisible) {
      switch (animationType) {
        case "fade-up":
          return `${baseClasses} opacity-0 translate-y-16`;
        case "slide-left":
          return `${baseClasses} opacity-0 -translate-x-20`;
        case "slide-right":
          return `${baseClasses} opacity-0 translate-x-20`;
        case "zoom":
          return `${baseClasses} opacity-0 scale-90`;
        case "bounce":
          return `${baseClasses} opacity-0 scale-95 translate-y-10`;
        default:
          return `${baseClasses} opacity-0 translate-y-10`;
      }
    }

    return `${baseClasses} opacity-100 translate-y-0 translate-x-0 scale-100`;
  };

  return (
    <div className="relative overflow-x-hidden">
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gray-200 z-50">
        <div
          className="h-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-300"
          style={{
            width: `${(visibleSections.size / 6) * 100}%`,
          }}
        />
      </div>

      {/* Hero Section - Always visible */}
      <section className="opacity-100 transition-opacity duration-700">
        <Hero />
      </section>

      {/* Course Categories - Fade Up */}
      <section ref={addToRefs} className={getAnimationClass(0, "fade-up")}>
        <CourseCategories />
      </section>

      {/* Course Section - Slide Left */}
      <section ref={addToRefs} className={getAnimationClass(1, "slide-left")}>
        <CourseSection />
      </section>

      {/* Know More - Zoom */}
      <section ref={addToRefs} className={getAnimationClass(2, "zoom")}>
        <KnowMore />
      </section>

      {/* Stats Section - Slide Right */}
        <StatSection />

      {/* Testimonials - Fade Up */}
        <TestimonialCard />

      {/* Newsletter - Bounce */}
     
        <Newsletter />

      {/* Custom CSS for bounce animation */}
      <style jsx>{`
        @keyframes bounce-in {
          0% {
            transform: scale(0.95) translateY(10px);
          }
          50% {
            transform: scale(1.02) translateY(-5px);
          }
          100% {
            transform: scale(1) translateY(0);
          }
        }

        .animate-bounce-in {
          animation: bounce-in 0.6s ease-out;
        }

        /* Smooth scrolling */
        html {
          scroll-behavior: smooth;
        }

        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 10px;
        }

        ::-webkit-scrollbar-track {
          background: #f1f5f9;
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #3b82f6 0%, #8b5cf6 100%);
          border-radius: 10px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #2563eb 0%, #7c3aed 100%);
        }
      `}</style>
    </div>
  );
}

export default Home;
