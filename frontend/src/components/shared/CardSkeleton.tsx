import React from "react";


const shimmerStyle: React.CSSProperties = {
  background: 'linear-gradient(90deg, #e5e7eb 25%, #f3f4f6 50%, #e5e7eb 75%)',
  backgroundSize: '200% 100%',
  animation: 'shimmer 1.2s linear infinite',
};

const CardSkeleton: React.FC<{ count?: number }> = ({ count = 6 }) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="p-4 bg-white rounded-xl shadow relative overflow-hidden">
        <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 relative overflow-hidden">
          <div style={shimmerStyle} className="absolute inset-0 rounded-full opacity-60 pointer-events-none" />
        </div>
        <div className="h-6 bg-gray-200 rounded w-3/5 mx-auto mb-2 relative overflow-hidden">
          <div style={shimmerStyle} className="absolute inset-0 rounded opacity-60 pointer-events-none" />
        </div>
        <div className="h-4 bg-gray-200 rounded w-4/5 mx-auto mb-1 relative overflow-hidden">
          <div style={shimmerStyle} className="absolute inset-0 rounded opacity-60 pointer-events-none" />
        </div>
        <div className="h-4 bg-gray-200 rounded w-2/5 mx-auto relative overflow-hidden">
          <div style={shimmerStyle} className="absolute inset-0 rounded opacity-60 pointer-events-none" />
        </div>
      </div>
    ))}
    <style>{`
      @keyframes shimmer {
        0% { background-position: -200% 0; }
        100% { background-position: 200% 0; }
      }
    `}</style>
  </div>
);

export default CardSkeleton;
