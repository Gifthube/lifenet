export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  stockStatus: "inStock" | "lowStock" | "outOfStock";
  category: string;
  brand: string;
  specs?: Record<string, string>;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
};

export const brands = [
  { id: "mikrotik", name: "MikroTik" },
  { id: "cisco", name: "Cisco" },
  { id: "ubiquiti", name: "Ubiquiti" },
  { id: "hp", name: "HP" },
  { id: "lenovo", name: "Lenovo" },
  { id: "tp-link", name: "TP-Link" }
];

export const products: Product[] = [
  {
    id: "mk-hex-lite",
    name: "MikroTik hEX lite (RB750r2)",
    price: 35000,
    image: "https://placehold.co/400x400/1E293B/22D3EE?text=+",
    stockStatus: "inStock",
    category: "routers",
    brand: "MikroTik",
    isBestSeller: true,
    specs: {
      "CPU": "850 MHz",
      "RAM": "64 MB",
      "Ethernet Ports": "5x 10/100",
      "PoE in": "Yes"
    }
  },
  {
    id: "mk-hap-ac2",
    name: "MikroTik hAP ac2 (RBD52G-5HacD2HnD-TC)",
    price: 75000,
    image: "https://placehold.co/400x400/1E293B/22D3EE?text=+",
    stockStatus: "inStock",
    category: "routers",
    brand: "MikroTik",
    isNewArrival: true,
    specs: {
      "Wireless": "Dual-Chain 2.4/5GHz",
      "CPU": "4 core 716 MHz",
      "RAM": "128 MB",
      "Ethernet Ports": "5x 10/100/1000"
    }
  },
  {
    id: "cisco-sg110-16",
    name: "Cisco SG110-16 16-Port Gigabit Switch",
    price: 120000,
    image: "https://placehold.co/400x400/1E293B/22D3EE?text=+",
    stockStatus: "lowStock",
    category: "switches",
    brand: "Cisco",
    isBestSeller: true,
    specs: {
      "Type": "Unmanaged",
      "Ports": "16x Gigabit Ethernet",
      "Switching Capacity": "32 Gbps"
    }
  },
  {
    id: "ubnt-litebeam-m5",
    name: "Ubiquiti LiteBeam M5 (LBE-M5-23)",
    price: 65000,
    image: "https://placehold.co/400x400/1E293B/22D3EE?text=+",
    stockStatus: "outOfStock",
    category: "antennas",
    brand: "Ubiquiti",
    isNewArrival: true,
    specs: {
      "Frequency": "5 GHz",
      "Gain": "23 dBi",
      "Range": "Up to 30+ km"
    }
  },
  {
    id: "cat6-cable-305m",
    name: "UTP Cat6 Network Cable Roll - 305m",
    price: 45000,
    image: "https://placehold.co/400x400/1E293B/22D3EE?text=+",
    stockStatus: "inStock",
    category: "cables",
    brand: "Generic",
    isBestSeller: true,
    specs: {
      "Length": "305 meters",
      "Type": "Cat6 UTP",
      "Material": "CCA"
    }
  }
];

export const categories = [
  { id: "routers", name: "Routers", nameAr: "موزعات الشبكة", iconName: "Wifi" },
  { id: "switches", name: "Switches", nameAr: "محولات", iconName: "Server" },
  { id: "antennas", name: "Antennas", nameAr: "هوائيات", iconName: "Radio" },
  { id: "cables", name: "Cables", nameAr: "كابلات", iconName: "Cable" },
  { id: "laptops", name: "Laptops", nameAr: "لابتوبات", iconName: "Laptop" },
  { id: "headphones", name: "Headphones", nameAr: "سماعات", iconName: "Headphones" }
];
