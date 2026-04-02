export interface User {
  company: string;
  bin: string;
  role: 'investor' | 'owner' | 'bank' | 'admin';
  industry: string;
  verified: boolean;
  avatar: string;
  projects: string[];
  watchlist: string[];
}

export interface Plot {
  id: string;
  cadastral: string;
  name: string;
  district: string;
  type: string;
  zone: string;
  zoneLabel: string;
  area: number;
  maxFloors: number;
  density: string;
  status: 'available' | 'considering' | 'occupied';
  price: number;
  total: number;
  srs: number;
  srsDetail: {
    eng: number;
    transport: number;
    docs: number;
    neighbors: number;
  };
  allowed: string[];
  infra: {
    roads: string;
    electro: string;
    water: string;
    gas: string;
    sewer: string;
  };
  owner: string;
  verified: boolean;
  views: number;
  requests: number;
  coordinates: number[][];
}

export interface Project {
  id: string;
  name: string;
  plotId: string;
  type: string;
  stage: string;
  progress: number;
  plannedEnd: string;
  image?: string;
  status?: 'active' | 'completed' | 'on-hold' | 'construction';
  monitoring: {
    stages: { name: string; status: 'completed' | 'current' | 'pending'; progress?: number }[];
    timeline: {
      planned: { start: string; end: string };
      actual: { start: string; end: string };
    };
    images: { url: string; label: string }[];
  };
  permits: {
    steps: {
      id: string;
      name: string;
      duration: string;
      status: 'completed' | 'current' | 'pending';
      date?: string;
      details: {
        docs: string[];
        authority: string;
        contact: string;
      };
    }[];
  };
  risks: {
    level: 'warning' | 'error' | 'success';
    text: string;
  }[];
  budget: {
    plan: number;
    fact: number;
    percent: number;
  };
}

export interface Deal {
  id?: string;
  plotId: string;
  status: 'request_sent' | 'negotiation' | 'escrow' | 'closed';
  date: string;
  owner: string;
  price?: number;
  response: string | null;
}

export interface Activity {
  text: string;
  time: string;
  icon: string;
}
