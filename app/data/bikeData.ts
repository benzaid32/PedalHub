import { Variants } from 'framer-motion';

// Golden ratio constant
export const GOLDEN_RATIO = 1.618;

// Bike styles data
export const bikeStyles = [
  {
    id: "road",
    label: "Road",
    description: "Perfect for city commutes and casual rides. Our Road bikes combine comfort and efficiency for daily cyclists.",
    color: "#22c55e", // Green
    icon: "🏙️",
    image: "/images/bike-urban.png"
  },
  {
    id: "mountain",
    label: "Mountain",
    description: "Built for off-road adventures. Durable frames and superior suspension for tackling rugged terrain.",
    color: "#f97316", // Orange
    icon: "⛰️",
    image: "/images/bike-mountain.png"
  },
  {
    id: "racing",
    label: "Racing",
    description: "Engineered for speed and performance. Lightweight materials and aerodynamic design for competitive cyclists.",
    color: "#3b82f6", // Blue
    icon: "🏁",
    image: "/images/bike-racing.png"
  }
];

// Accessory categories data
export const accessoryCategories = [
  {
    name: "Safety Gear",
    icon: "🛡️",
    color: "#f59e0b", // Amber
    description: "Essential protection for every rider - helmets, reflective gear, and lights to keep you safe on any road."
  },
  {
    name: "Performance Parts",
    icon: "⚙️",
    color: "#3b82f6", // Blue
    description: "Upgrade your ride with high-performance components - from carbon wheels to electronic shifting systems."
  },
  {
    name: "Comfort Add-ons",
    icon: "🧤",
    color: "#8b5cf6", // Purple
    description: "Enhance your riding experience with ergonomic grips, custom saddles, and moisture-wicking apparel."
  }
];

// Animation variants for titles
export const titleVariants: Variants = {
  hidden: { 
    opacity: 0, 
    y: 20,
    filter: "blur(10px)",
  },
  visible: { 
    opacity: 1, 
    y: 0,
    filter: "blur(0px)",
  }
}; 