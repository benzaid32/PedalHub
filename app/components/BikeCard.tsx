import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface BikeCardProps {
  id: string;
  name: string;
  price: string;
  image: string;
  color: string;
  category: string;
  index?: number;
}

export default function BikeCard({ id, name, price, image, color, category, index = 0 }: BikeCardProps) {
  return (
    <motion.div 
      className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden flex flex-col h-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.4, 
        delay: index * 0.1,
        ease: "easeOut"
      }}
      whileHover={{ y: -5 }}
    >
      <Link href={`/bikes/${id}`} className="group h-full flex flex-col">
        <div className="relative pt-[75%] overflow-hidden bg-gray-50">
          {/* Color accent at top */}
          <div 
            className="absolute top-0 left-0 right-0 h-1 z-10"
            style={{ backgroundColor: color }}
          />
          
          {/* Bike image with hover effect */}
          <div className="absolute inset-0 flex items-center justify-center p-6">
            <motion.div
              className="relative w-full h-full"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <Image
                src={image}
                alt={name}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-contain group-hover:drop-shadow-md transition-all duration-300"
                priority={index < 4}
              />
            </motion.div>
          </div>
          
          {/* Category tag */}
          <div className="absolute top-3 right-3 z-10">
            <span 
              className="inline-block py-1 px-2.5 rounded-full text-xs font-medium"
              style={{ 
                backgroundColor: `${color}15`,
                color: color
              }}
            >
              {category}
            </span>
          </div>
        </div>
        
        <div className="p-4 flex-grow flex flex-col">
          <h3 className="font-medium text-base sm:text-lg text-gray-900 group-hover:text-amber-600 transition-colors duration-200 line-clamp-2">
            {name}
          </h3>
          
          <div className="mt-auto pt-4 flex items-center justify-between">
            <div className="font-medium" style={{ color }}>
              {price}
              <span className="text-xs text-gray-500 ml-1">/day</span>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center justify-center font-medium text-sm text-amber-600 hover:text-amber-700 transition-colors duration-200"
            >
              <span className="mr-1.5">Details</span>
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                className="group-hover:translate-x-1 transition-transform duration-200"
              >
                <path d="M5 12h14"></path>
                <path d="M12 5l7 7-7 7"></path>
              </svg>
            </motion.button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
} 