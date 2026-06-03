export interface Agent {
  id: string;
  name: string;
  tagline: string;
  category: string;
  categorySlug: string;
  description: string;
  detailedOverview: string;
  price: number;
  rating: number;
  reviewCount: number;
  iconName: string; // PieChart, PenTool, Mail, Code, Bot, TrendingUp, etc.
  iconColor: 'cyan' | 'purple' | 'pink' | 'emerald' | 'amber' | 'blue';
  tags: string[];
  features: string[];
  techStack: string[];
  fileStructure: {
    name: string;
    type: 'file' | 'folder';
    content?: string;
    children?: { name: string; type: 'file' | 'folder'; content?: string }[];
  }[];
  reviews: {
    id: string;
    user: string;
    avatar: string;
    rating: number;
    text: string;
    date: string;
  }[];
  demoPlayground: {
    inputLabel: string;
    placeholder: string;
    defaultInput: string;
    steps: string[];
    simulatedOutput: string;
  };
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  iconName: string;
  agentCount: number;
  glowColor: string;
}

export interface CartItem {
  agent: Agent;
}

export interface MyPurchase {
  id: string; // order ID
  purchaseDate: string;
  agentId: string;
  downloadKey: string;
}

export interface UserProfile {
  name: string;
  email: string;
  company: string;
  role: string;
  apiKeySet: boolean;
  tier: 'Free' | 'Pro' | 'Enterprise';
}
