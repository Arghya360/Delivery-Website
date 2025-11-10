import { useEffect, useState } from "react";
import { Package, MapPin } from "lucide-react";

const DeliveryAnimation = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [loadingText, setLoadingText] = useState("Preparing your logistics...");

  useEffect(() => {
    // Change loading text dynamically
    const textTimer1 = setTimeout(() => {
      setLoadingText("Connecting global networks...");
    }, 1200);

    const textTimer2 = setTimeout(() => {
      setLoadingText("Almost there...");
    }, 2400);

    // Hide animation after 3.5 seconds
    const hideTimer = setTimeout(() => {
      setIsVisible(false);
    }, 3500);

    return () => {
      clearTimeout(textTimer1);
      clearTimeout(textTimer2);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-[#F5F7FA] z-[100] flex items-center justify-center overflow-hidden">
      <div className="relative w-full max-w-4xl px-8">
        {/* Brand Name */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-3">
            <span className="text-[#0066CC]">Transport</span>
            <span className="text-[#FF5722]">Logistic</span>
          </h1>
          <p className="text-base text-gray-500 font-light tracking-wide animate-fade-in" style={{ animationDelay: '0.2s' }}>
            {loadingText}
          </p>
        </div>

        {/* Journey Route Container */}
        <div className="relative h-32 flex items-center">
          {/* Package Origin (Left) */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 z-10 animate-[bounce-in_0.5s_ease-out]">
            <div className="relative">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#0066CC] to-[#0052A0] flex items-center justify-center shadow-lg">
                <Package className="w-8 h-8 text-white" strokeWidth={2.5} />
              </div>
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
                <span className="text-xs font-medium text-gray-600">Origin</span>
              </div>
            </div>
          </div>

          {/* Destination (Right) */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 z-10 animate-[bounce-in_0.5s_0.3s_ease-out_both]">
            <div className="relative">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#FF5722] to-[#E64A19] flex items-center justify-center shadow-lg">
                <MapPin className="w-8 h-8 text-white" strokeWidth={2.5} />
              </div>
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
                <span className="text-xs font-medium text-gray-600">Destination</span>
              </div>
            </div>
          </div>

          {/* Dashed Route Line (Background) */}
          <div className="absolute left-12 right-12 top-1/2 -translate-y-1/2 h-1">
            <svg width="100%" height="4" className="absolute inset-0">
              <line
                x1="0"
                y1="2"
                x2="100%"
                y2="2"
                stroke="#D1D5DB"
                strokeWidth="4"
                strokeDasharray="12 8"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Animated Gradient Progress Line */}
          <div className="absolute left-12 right-12 top-1/2 -translate-y-1/2 h-1 overflow-hidden">
            <div className="h-1 bg-gradient-to-r from-[#0066CC] via-[#0080FF] to-[#FF5722] rounded-full animate-[route-progress_3s_0.5s_ease-in-out_forwards] origin-left" style={{ width: '100%', transform: 'scaleX(0)' }} />
          </div>

          {/* Milestone Dots */}
          {[25, 50, 75].map((position, index) => (
            <div
              key={position}
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 animate-[milestone-light_0.4s_ease-out_forwards]"
              style={{
                left: `${position}%`,
                animationDelay: `${0.8 + index * 0.6}s`,
                opacity: 0
              }}
            >
              <div className="w-3 h-3 rounded-full bg-white border-2 border-[#0066CC] shadow-md" />
            </div>
          ))}

          {/* Animated Truck */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-8 animate-[truck-journey_3s_0.5s_ease-in-out_forwards] z-20">
            <svg width="100" height="70" viewBox="0 0 100 70" className="drop-shadow-lg">
              {/* Motion Lines */}
              <g className="animate-[motion-lines_0.6s_ease-in-out_infinite]" opacity="0.6">
                <line x1="5" y1="25" x2="15" y2="25" stroke="#0066CC" strokeWidth="2" strokeLinecap="round" />
                <line x1="8" y1="32" x2="18" y2="32" stroke="#0066CC" strokeWidth="2" strokeLinecap="round" />
                <line x1="5" y1="39" x2="15" y2="39" stroke="#0066CC" strokeWidth="2" strokeLinecap="round" />
              </g>

              {/* Truck Body */}
              <rect x="25" y="20" width="50" height="28" fill="#0066CC" rx="3" />
              <rect x="75" y="28" width="22" height="20" fill="#0066CC" rx="3" />

              {/* Cabin */}
              <path d="M 75 28 L 88 28 L 85 18 L 75 18 Z" fill="#0052A0" />

              {/* Windows */}
              <rect x="78" y="20" width="8" height="6" fill="#E0F2FE" rx="1.5" opacity="0.9" />
              <rect x="78" y="30" width="7" height="8" fill="#E0F2FE" rx="1.5" opacity="0.9" />
              <rect x="87" y="30" width="8" height="8" fill="#E0F2FE" rx="1.5" opacity="0.9" />

              {/* Package in truck */}
              <rect x="38" y="25" width="20" height="18" fill="#E8E4D9" stroke="#8B7355" strokeWidth="1.2" rx="1.5" />
              <line x1="48" y1="25" x2="48" y2="43" stroke="#8B7355" strokeWidth="1.5" />

              {/* Wheels with rotation animation */}
              <g className="animate-[wheel-rotate_0.8s_linear_infinite]" style={{ transformOrigin: '42px 52px' }}>
                <circle cx="42" cy="52" r="8" fill="#1F2937" />
                <circle cx="42" cy="52" r="5" fill="#374151" />
                <rect x="41" y="47" width="2" height="10" fill="#1F2937" />
              </g>
              <g className="animate-[wheel-rotate_0.8s_linear_infinite]" style={{ transformOrigin: '83px 52px' }}>
                <circle cx="83" cy="52" r="8" fill="#1F2937" />
                <circle cx="83" cy="52" r="5" fill="#374151" />
                <rect x="82" y="47" width="2" height="10" fill="#1F2937" />
              </g>

              {/* Highlights */}
              <rect x="28" y="23" width="42" height="4" fill="white" opacity="0.15" rx="1" />
              <circle cx="95" cy="38" r="2.5" fill="#FFD700" opacity="0.9" />

              {/* Dust Cloud */}
              <ellipse cx="18" cy="55" rx="8" ry="4" fill="#D1D5DB" opacity="0.3" className="animate-[dust-cloud_0.8s_ease-out_infinite]" />
            </svg>
          </div>
        </div>

        {/* Percentage Counter */}
        <div className="text-center mt-16 animate-fade-in" style={{ animationDelay: '0.5s' }}>
          <div className="inline-block">
            <div className="text-2xl font-bold text-[#0066CC] animate-[count-up_3s_ease-out_forwards]">
              0%
            </div>
          </div>
        </div>
      </div>

      {/* Accessibility: Respect prefers-reduced-motion */}
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
};

export default DeliveryAnimation;
