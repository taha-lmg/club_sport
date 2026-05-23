export interface Paiement {
  id: number;
  userId: number;
  userName?: string;
  amount: number;
  status: 'PENDING' | 'COMPLETED' | 'FAILED';
  type: 'SUBSCRIPTION' | 'EQUIPMENT' | 'EVENT' | 'OTHER';
  description: string;
  createdAt: string;
  paymentIntentId?: string;
  client_secret?: string;
}

export interface PaymentFormData {
  cardName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
  amount: number;
  description: string;
  type: 'SUBSCRIPTION' | 'EQUIPMENT' | 'EVENT' | 'OTHER';
}

export interface PaymentOption {
  id: string;
  name: string;
  description: string;
  amount: number;
  type: 'SUBSCRIPTION' | 'EQUIPMENT' | 'EVENT' | 'OTHER';
}

export const PAYMENT_OPTIONS: PaymentOption[] = [
  {
    id: 'annual-membership',
    name: 'Annual Membership Fee',
    description: 'Annual membership subscription for the sports club',
    amount: 120,
    type: 'SUBSCRIPTION'
  },
  {
    id: 'equipment-fee',
    name: 'Team Equipment Fee',
    description: 'Contribution to team equipment and materials',
    amount: 45,
    type: 'EQUIPMENT'
  },
  {
    id: 'tournament-fee',
    name: 'Tournament Entry Fee',
    description: 'Entry fee for upcoming tournaments',
    amount: 35,
    type: 'EVENT'
  }
];