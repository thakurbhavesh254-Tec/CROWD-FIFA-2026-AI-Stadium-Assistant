export interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  language?: string;
  translatedText?: string;
}

export type LocationType = 
  | 'seat'
  | 'food'
  | 'washroom'
  | 'medical'
  | 'parking'
  | 'exit'
  | 'gate'
  | 'merchandise'
  | 'vip'
  | 'prayer'
  | 'charging';

export interface StadiumLocation {
  id: string;
  name: string;
  type: LocationType;
  x: number; // percentage coordinate 0-100
  y: number; // percentage coordinate 0-100
  level: 'L1' | 'L2' | 'L3';
  description?: string;
}

export interface GateCrowdStatus {
  id: string;
  gate: string;
  density: 'Low' | 'Medium' | 'High' | 'Critical';
  waitingTime: number; // in minutes
  entryQueueSize: number;
  exitQueueSize: number;
  recommendation: string;
}

export interface TransportOption {
  id: string;
  mode: 'Metro' | 'Bus' | 'Taxi' | 'Rideshare' | 'Walking' | 'Cycling';
  time: number; // in minutes
  cost: number; // in USD
  carbon: number; // in kg CO2
  traffic: 'Clear' | 'Moderate' | 'Heavy' | 'Gridlock';
  ecoScore: number; // 0-100
  isRecommended: boolean;
  recommendationReason?: string;
}

export interface SustainabilityStation {
  id: string;
  name: string;
  type: 'refill' | 'bin';
  distance: string;
  status: 'Available' | 'Full' | 'Maintenance';
}

export interface VolunteerTask {
  id: string;
  title: string;
  time: string;
  status: 'Pending' | 'In Progress' | 'Completed';
  location: string;
}

export interface IncidentReport {
  id: string;
  title: string;
  time: string;
  status: 'Open' | 'Investigating' | 'Resolved';
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  location: string;
  reportedBy: string;
}

export interface LiveMatch {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeFlag: string;
  awayFlag: string;
  homeScore: number;
  awayScore: number;
  minute: number;
  status: 'LIVE' | 'UPCOMING' | 'FT';
  stadium: string;
  group: string;
}
