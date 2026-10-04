export type ActiveTab = 'prototype' | 'audit';

export interface AuditMetric {
  title: string;
  score: number;
  khadijeStatus: string;
  idealStatus: string;
  recommendation: string;
  iconName: string;
}

export interface DonationIntent {
  id: string;
  title: string;
  category: 'qorbani' | 'aqiqah' | 'food' | 'health' | 'education' | 'general';
  description: string;
  unitPrice?: number;
  unitLabel?: string;
  allowCustomAmount: boolean;
  minAmount: number;
  popularAmounts: number[];
  religiousDetails?: string;
  image: string;
}

export interface Campaign {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  targetAmount: number;
  raisedAmount: number;
  donorsCount: number;
  daysLeft: number;
  category: string;
  image: string;
  province: string;
  urgency: 'high' | 'normal' | 'completed';
}

export interface PledgeTracking {
  trackingCode: string;
  donorName: string;
  intentTitle: string;
  amount: number;
  date: string;
  currentStep: number;
  steps: {
    step: number;
    title: string;
    date: string;
    description: string;
    completed: boolean;
    photoProofUrl?: string;
  }[];
  beneficiaryLocation: string;
  beneficiaryFamilyCount: number;
  customNote?: string;
}

export interface FinancialReportItem {
  category: string;
  amount: number;
  percentage: number;
  color: string;
  description: string;
}

export interface Beneficiary {
  id: string;
  familyCode: string;
  headName: string;
  nationalId: string;
  phone: string;
  familyMembersCount: number;
  category: 'orphan' | 'female_headed' | 'disabled_illness' | 'elderly' | 'seasonal_worker';
  district: string;
  address: string;
  needLevel: 'critical' | 'high' | 'medium';
  receivedPackagesCount: number;
  lastReceivedDate: string;
  notes?: string;
  isInspected: boolean;
  assignedPledgeCode?: string;
}

