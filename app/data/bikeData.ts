import { Variants } from 'framer-motion';

// Golden ratio constant
export const GOLDEN_RATIO = 1.618;

// Bike styles data
export const bikeStyles = [
  {
    id: "road",
    label: "Road",
    description: "A paved-road category for city commutes and casual rides. Current frame, drivetrain, and brake specifications are confirmed with the available model.",
    color: "#22c55e", // Green
    icon: "🏙️",
    image: "/images/bike-urban.png"
  },
  {
    id: "mountain",
    label: "Mountain",
    description: "An off-road category for trails and rougher terrain. Current suspension and component specifications are confirmed with the available model.",
    color: "#f97316", // Orange
    icon: "⛰️",
    image: "/images/bike-mountain.png"
  },
  {
    id: "racing",
    label: "Racing",
    description: "A road-performance category for riders who prefer a faster, more forward position. Current frame and drivetrain specifications are confirmed with the available model.",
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
    description: "Helmets, visibility gear, and lights selected for the rider, route, fit, and applicable local requirements."
  },
  {
    name: "Performance Parts",
    icon: "⚙️",
    color: "#3b82f6", // Blue
    description: "Replacement and upgrade components matched to your bike's compatibility, condition, and intended use."
  },
  {
    name: "Comfort Add-ons",
    icon: "🧤",
    color: "#8b5cf6", // Purple
    description: "Contact-point and carrying options selected around fit, riding position, trip length, and personal preference."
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
