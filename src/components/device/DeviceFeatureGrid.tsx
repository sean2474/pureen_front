'use client';

interface Feature {
  title: string;
  description?: string;
  icon?: string;
  imagePath?: string;
}

interface DeviceFeatureGridProps {
  title: string;
  subtitle?: string;
  features: Feature[];
  columns?: 2 | 3 | 4;
  bgColor?: string;
}

/**
 * Feature grid for device pages to showcase benefits or features in a grid layout
 * 
 * @component
 * @example
 * ```tsx
 * <DeviceFeatureGrid 
 *   title="탄력있는 피부 솔루션" 
 *   features={[
 *     { title: "이마/미간", description: "주름개선" },
 *     { title: "눈가/입가", description: "주름개선" }
 *   ]}
 *   columns={2}
 * />
 * ```
 */
export const DeviceFeatureGrid: React.FC<DeviceFeatureGridProps> = ({
  title,
  subtitle,
  features,
  columns = 3,
  bgColor = "bg-white"
}) => {
  const getColumnClass = () => {
    switch (columns) {
      case 2: return "grid-cols-1 sm:grid-cols-2";
      case 3: return "grid-cols-1 sm:grid-cols-2 md:grid-cols-3";
      case 4: return "grid-cols-1 sm:grid-cols-2 md:grid-cols-4";
      default: return "grid-cols-1 sm:grid-cols-2 md:grid-cols-3";
    }
  };

  return (
    <section className={`py-16 ${bgColor}`}>
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-medium text-brown-800 mb-2">
            {title}
          </h2>
          {subtitle && (
            <p className="text-lg text-brown-600">
              {subtitle}
            </p>
          )}
        </div>
        
        <div className={`grid ${getColumnClass()} gap-6 md:gap-8`}>
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-beige-50 p-6 rounded-lg text-center flex flex-col items-center"
            >
              {feature.imagePath && (
                <div className="w-16 h-16 mb-4">
                  <img 
                    src={feature.imagePath} 
                    alt={feature.title} 
                    className="w-full h-full object-contain"
                  />
                </div>
              )}
              {feature.icon && (
                <div className="w-12 h-12 mb-4 text-brown-700">
                  {feature.icon}
                </div>
              )}
              <h3 className="text-lg md:text-xl font-medium text-brown-800 mb-2">
                {feature.title}
              </h3>
              {feature.description && (
                <p className="text-sm md:text-base text-brown-600">
                  {feature.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
