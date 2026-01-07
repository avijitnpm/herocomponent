'use client';
import { useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';

// Style 1: Split Layout (Text Left, Media Right)

function SplitHero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid min-h-[calc(100vh-4rem)] grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12 items-center py-12 lg:py-0">
          {/* Left Content */}
          <div className="animate-fadeIn space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-4 py-1.5 text-sm font-medium text-gray-700">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gray-600 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gray-600"></span>
              </span>
              Now Available
            </div>

            {/* Heading */}
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Build Something
              <br />
              <span className="text-gray-600">That Matters</span>
            </h1>

            {/* Description */}
            <p className="text-lg text-gray-600 max-w-xl">
              Transform your vision into reality with tools designed for modern teams. Simple, powerful, and built for scale.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="/sign-up"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-gray-800 hover:shadow-lg hover:scale-105"
              >
                Get Started Free
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="/demo"
                className="group inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-900 transition-all duration-300 hover:border-gray-400 hover:shadow-md"
              >
                <Play className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                Watch Demo
              </a>
            </div>

            {/* Social Proof */}
            <div className="flex items-center gap-6 pt-4">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-8 w-8 rounded-full bg-gray-300 border-2 border-white"
                  />
                ))}
              </div>
              <p className="text-sm text-gray-600">
                <span className="font-semibold text-gray-900">2,000+</span> teams already building
              </p>
            </div>
          </div>

          {/* Right Media */}
          <div className="animate-fadeInRight relative">
            <div className="aspect-4/3 rounded-2xl bg-gradient-to from-gray-100 to-gray-200 shadow-2xl overflow-hidden border border-gray-200">
              {/* Placeholder for Image/Video */}
              <div className="h-full w-full flex items-center justify-center text-gray-400">
                <div className="text-center space-y-2">
                  <div className="mx-auto h-16 w-16 rounded-lg bg-gray-300" />
                  <p className="text-sm font-medium">Your Image/Video Here</p>
                  <p className="text-xs">1200 x 900 recommended</p>
                </div>
              </div>
            </div>
            {/* Floating Element */}
            <div className="absolute -bottom-6 -left-6 rounded-xl bg-white p-4 shadow-xl border border-gray-200 animate-float">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-green-100 flex items-center justify-center">
                  <span className="text-green-600 text-xl">✓</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Production Ready</p>
                  <p className="text-xs text-gray-500">Deploy with confidence</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Style 2: Centered Layout (Text Center, Media Below)

// CSS for animations
const styles = `
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInRight {
  from {
    opacity: 0;
    transform: translateX(40px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.animate-fadeIn {
  animation: fadeIn 0.8s ease-out;
}

.animate-fadeInRight {
  animation: fadeInRight 0.8s ease-out 0.2s backwards;
}

.animate-fadeInUp {
  animation: fadeInUp 0.8s ease-out 0.3s backwards;
}

.animate-float {
  animation: float 3s ease-in-out infinite;
}
`;

// Inject styles
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style');
  styleSheet.textContent = styles;
  document.head.appendChild(styleSheet);
}

export default SplitHero;