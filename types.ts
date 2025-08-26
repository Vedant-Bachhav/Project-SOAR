
export interface Server {
  id: string;
  name: string;
  description: string;
  ranking: number;
  memberCount: number;
  category: string;
  isExpert: boolean;
  isActive: boolean;
}

export interface Category {
  id: string;
  name: string;
  memberCount: number; // Sum of server member counts
}

// Node type for D3 force simulation
export type D3Node = {
  id: string;
  name: string;
  memberCount: number;
  type: 'server' | 'category';
  data: Server | Category;
  x?: number;
  y?: number;
  vx?: number;
  vy?: number;
  fx?: number | null;
  fy?: number | null;
};

// Link type for D3 force simulation
export interface D3Link {
  source: string | D3Node;
  target: string | D3Node;
}
