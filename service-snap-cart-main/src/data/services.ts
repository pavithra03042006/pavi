export interface Service {
  id: string;
  title: string;
  rating: number;
  reviews: string;
  price: number;
  originalPrice?: number;
  duration: string;
  pricePerUnit?: string;
  badge?: string;
  description: string[];
  category: string;
  image?: string;
}

export const services: Service[] = [
  {
    id: "foam-jet-2",
    title: "Foam-jet service (2 ACs)",
    rating: 4.77,
    reviews: "1.8M",
    price: 1298,
    originalPrice: 1398,
    duration: "1 hr 30 mins",
    pricePerUnit: "₹649 per AC",
    description: [
      "Applicable for both window or split ACs",
      "Indoor unit deep cleaning with foam & jet spray"
    ],
    category: "Cleaning"
  },
  {
    id: "foam-jet-3",
    title: "Foam-jet service (3 ACs)",
    rating: 4.77,
    reviews: "1.8M",
    price: 1797,
    originalPrice: 2097,
    duration: "2 hrs 15 mins",
    pricePerUnit: "₹599 per AC",
    badge: "3 ACs PACK",
    description: [
      "Applicable for both window or split ACs",
      "Indoor unit deep cleaning with foam & jet spray"
    ],
    category: "Cleaning"
  },
  {
    id: "foam-jet-4",
    title: "Foam-jet service (4 ACs)",
    rating: 4.77,
    reviews: "1.8M",
    price: 2196,
    originalPrice: 2796,
    duration: "3 hrs",
    pricePerUnit: "₹549 per AC",
    badge: "4 ACs PACK",
    description: [
      "Applicable for both window or split ACs",
      "Indoor unit deep cleaning with foam & jet spray"
    ],
    category: "Cleaning"
  },
  {
    id: "split-installation",
    title: "Split AC installation",
    rating: 4.70,
    reviews: "109K",
    price: 1699,
    duration: "2 hrs",
    description: [
      "Professional installation of split AC unit",
      "Includes mounting, piping, and wiring"
    ],
    category: "Installation"
  },
  {
    id: "window-installation",
    title: "Window AC installation",
    rating: 4.80,
    reviews: "13K",
    price: 1099,
    duration: "2 hrs",
    description: [
      "Professional installation of window AC unit",
      "Includes mounting and wiring"
    ],
    category: "Installation"
  },
  {
    id: "split-uninstallation",
    title: "Split AC uninstallation",
    rating: 4.82,
    reviews: "111K",
    price: 899,
    duration: "60 mins",
    description: [
      "Safe removal of split AC unit",
      "Includes dismounting and gas recovery"
    ],
    category: "Installation"
  },
  {
    id: "lite-service",
    title: "Lite AC service",
    rating: 4.78,
    reviews: "283K",
    price: 599,
    duration: "45 mins",
    description: [
      "Applicable for both window & split ACs",
      "Indoor unit cleaning with water jet spray"
    ],
    category: "Cleaning"
  },
  {
    id: "no-cooling-repair",
    title: "AC less/no cooling repair",
    rating: 4.76,
    reviews: "471K",
    price: 299,
    duration: "2 hrs 30 mins",
    badge: "NO COOLING",
    description: [
      "Diagnosis and repair of cooling issues",
      "Expert technician assessment"
    ],
    category: "Repair"
  },
  {
    id: "power-issue-repair",
    title: "AC power issue repair",
    rating: 4.73,
    reviews: "124K",
    price: 299,
    duration: "60 mins",
    badge: "NO POWER",
    description: [
      "Diagnosis and repair of power issues",
      "Electrical component check"
    ],
    category: "Repair"
  },
  {
    id: "noise-repair",
    title: "AC noise/smell repair",
    rating: 4.78,
    reviews: "36K",
    price: 499,
    duration: "60 mins",
    badge: "NOISE & ODOUR",
    description: [
      "Diagnosis and repair of noise/smell issues",
      "Component inspection and cleaning"
    ],
    category: "Repair"
  },
  {
    id: "water-leakage-repair",
    title: "AC water leakage repair",
    rating: 4.71,
    reviews: "146K",
    price: 799,
    duration: "60 mins",
    badge: "WATER LEAKAGE",
    description: [
      "Diagnosis and repair of water leakage",
      "Drainage system check and cleaning"
    ],
    category: "Repair"
  },
  {
    id: "gas-refill",
    title: "Gas refill & check-up",
    rating: 4.79,
    reviews: "119K",
    price: 2700,
    duration: "2 hrs 30 mins",
    description: [
      "Complete gas refill service",
      "System pressure check and optimization"
    ],
    category: "Repair"
  }
];

export const categories = ["All", "Cleaning", "Installation", "Repair"];
